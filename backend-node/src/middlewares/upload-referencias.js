import { randomUUID } from 'node:crypto';
import { mkdir, rename, unlink } from 'node:fs/promises';
import path from 'node:path';
import multer from 'multer';
import { fileTypeFromFile } from 'file-type';
import { ErroHttp } from './erros.js';

// Tipos de imagem autorizados como referência de arte do orçamento (UC-10, RF.10).
const MIME_PERMITIDOS = new Set(['image/jpeg', 'image/png', 'image/webp']);

/**
 * Garante que o diretório de referência de arte exista antes do recebimento de anexos.
 * @param {string} diretorio Caminho absoluto definido para arquivos do UC-10.
 * @returns {Promise<void>} Promise concluída quando o diretório estiver disponível.
 * Requisito: UC-10/RF.10; caminho armazenado em itens_orcamento.referencia_arte.
 */
export async function prepararDiretorioUploads(diretorio) {
  // Cria os diretórios intermediários se necessário e preserva os existentes.
  await mkdir(diretorio, { recursive: true });
}

/**
 * Configura o middleware Multer para receber imagens de referência do orçamento.
 * @param {string} diretorio Diretório onde os arquivos aceitos serão gravados temporariamente.
 * @param {{limiteArquivos?: number, limiteBytes?: number}} opcoes Limites de arquivo opcionais.
 * @returns {import('multer').RequestHandler} Middleware que interpreta campos multipart/form-data.
 * Requisito: UC-10/RF.10; associa anexos a itens_orcamento.referencia_arte.
 */
export function criarUploadReferencias(diretorio, opcoes = {}) {
  const limiteArquivos = opcoes.limiteArquivos ?? 10;
  const limiteBytes = opcoes.limiteBytes ?? 5 * 1024 * 1024;
  // Usa identificador aleatório no nome físico para não confiar no nome enviado pelo usuário.
  const armazenamento = multer.diskStorage({
    // Grava anexos no diretório específico preparado para referências de arte.
    // @param {import('express').Request} req Requisição que contém o formulário de orçamento.
    // @param {object} arquivo Metadados do arquivo de imagem recebido.
    // @param {Function} callback Retorno do Multer com diretório ou erro.
    destination: (req, arquivo, callback) => callback(null, diretorio),
    // Não reutiliza nomes recebidos do navegador no sistema de arquivos.
    // @param {import('express').Request} req Requisição que contém o formulário de orçamento.
    // @param {object} arquivo Metadados do arquivo para o qual será gerado nome aleatório.
    // @param {Function} callback Retorno do Multer com nome aleatório ou erro.
    filename: (req, arquivo, callback) => callback(null, randomUUID()),
  });

  return multer({
    storage: armazenamento,
    limits: {
      fileSize: limiteBytes,
      files: limiteArquivos,
      fields: 1,
      parts: limiteArquivos + 1,
      fieldSize: 128 * 1024,
    },
    // Faz uma primeira triagem pelo MIME declarado; o conteúdo real é verificado depois do upload.
    fileFilter: (req, arquivo, callback) => {
      if (!MIME_PERMITIDOS.has(arquivo.mimetype)) {
        return callback(new ErroHttp(400, 'O anexo deve ser uma imagem JPEG, PNG ou WebP.'));
      }

      return callback(null, true);
    },
  }).any();
}

/**
 * Verifica o formato real das imagens e associa cada arquivo ao índice do item do orçamento.
 * @param {import('express').Request} req Requisição multipart com arquivos e campos do formulário.
 * @param {import('express').Response} res Resposta Express, não utilizada antes do próximo controller.
 * @param {import('express').NextFunction} next Middleware seguinte ou cadeia de tratamento de erros.
 * @returns {Promise<void>} Continuação após validação ou propagação do erro após limpeza dos anexos.
 * Requisito: UC-10/RF.10, com referências associadas à tabela itens_orcamento.
 */
export async function validarArquivosReferencia(req, res, next) {
  const arquivos = Array.isArray(req.files) ? req.files : [];
  const indicesUtilizados = new Set();
  req.arquivosReferenciaSalvos = [];

  // Valida todos os campos e assinaturas; nenhum anexo inválido é mantido após uma falha.
  try {
    for (const arquivo of arquivos) {
      // O índice do campo multipart identifica a posição do item em dados.itens.
      const correspondencia = /^referencia_arte_(0|[1-9]\d*)$/.exec(arquivo.fieldname);

      if (!correspondencia) {
        throw new ErroHttp(
          400,
          'Use os campos referencia_arte_0, referencia_arte_1 e assim por diante.',
        );
      }

      const indice = Number(correspondencia[1]);

      if (!Number.isSafeInteger(indice) || indicesUtilizados.has(indice)) {
        throw new ErroHttp(400, 'Cada item do orçamento pode receber no máximo uma imagem.');
      }

      // Examina a assinatura binária para impedir que a extensão ou o MIME declarado enganem a validação.
      const tipoReal = await fileTypeFromFile(arquivo.path);

      if (!tipoReal || !MIME_PERMITIDOS.has(tipoReal.mime)) {
        throw new ErroHttp(400, 'O conteúdo do anexo não corresponde a uma imagem JPEG, PNG ou WebP.');
      }

      // Acrescenta somente a extensão deduzida do conteúdo aprovado, preservando o nome aleatório.
      const caminhoFinal = `${arquivo.path}.${tipoReal.ext}`;
      await rename(arquivo.path, caminhoFinal);
      arquivo.path = caminhoFinal;
      arquivo.filename = path.basename(caminhoFinal);
      arquivo.indiceItem = indice;
      indicesUtilizados.add(indice);
      req.arquivosReferenciaSalvos.push(arquivo.path);
    }

    return next();
  } catch (erro) {
    // Remove os arquivos já validados e o arquivo que falhou antes de encaminhar o erro.
    await removerArquivos(req.arquivosReferenciaSalvos);

    for (const arquivo of arquivos) {
      if (!req.arquivosReferenciaSalvos.includes(arquivo.path)) {
        await removerArquivoSeExistir(arquivo.path);
      }
    }

    return next(erro);
  }
}

/**
 * Remove do sistema de arquivos os anexos associados a uma solicitação que não foi persistida.
 * @param {string[]} caminhos Lista de caminhos absolutos temporários a remover.
 * @returns {Promise<void>} Promise concluída após tentar remover cada arquivo listado.
 * Requisito: UC-10/RF.10; limpeza dos arquivos ligados a itens_orcamento.
 */
export async function removerArquivos(caminhos) {
  for (const caminho of caminhos) {
    await removerArquivoSeExistir(caminho);
  }
}

/**
 * Remove um único arquivo temporário e registra falhas de limpeza diferentes de arquivo ausente.
 * @param {string} caminho Caminho absoluto do arquivo gerado pelo middleware de upload.
 * @returns {Promise<void>} Promise concluída após a remoção ou registro da falha.
 * Requisito: UC-10/RF.10; rotina interna de limpeza de referências de arte.
 */
async function removerArquivoSeExistir(caminho) {
  try {
    await unlink(caminho);
  } catch (erro) {
    if (erro.code !== 'ENOENT') {
      console.error('Não foi possível remover um anexo temporário:', erro);
    }
  }
}
