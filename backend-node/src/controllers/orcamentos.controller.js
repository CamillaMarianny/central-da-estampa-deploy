import { criarSolicitacaoOrcamento } from '../models/orcamentos.model.js';
import {
  ErroHttp,
  tratarAssincrono,
} from '../middlewares/erros.js';
import {
  converterIdPositivo,
  validarObservacao,
  validarTexto,
} from '../middlewares/validacoes.js';
import { removerArquivos } from '../middlewares/upload-referencias.js';

/**
 * Lê o conteúdo de uma solicitação enviada como JSON ou como formulário multipart.
 * @param {import('express').Request} req Requisição HTTP já interpretada pelos middlewares Express/Multer.
 * @returns {object} Objeto de solicitação decodificado a partir do corpo recebido.
 * Requisitos: UC-05/RF.05 para formulário e UC-10/RF.10 para formulário multipart com imagens;
 * tabelas clientes, solicitacoes_orcamento e itens_orcamento.
 */
function lerDadosSolicitacao(req) {
  if (req.is('multipart/form-data')) {
    // O formulário multipart carrega os dados textuais em um campo JSON chamado dados.
    if (typeof req.body.dados !== 'string') {
      throw new ErroHttp(400, 'O formulário multipart deve conter o campo dados em JSON.');
    }

    // Converte o JSON e substitui erro de sintaxe por mensagem de validação compreensível.
    try {
      return JSON.parse(req.body.dados);
    } catch {
      throw new ErroHttp(400, 'O campo dados deve conter um JSON válido.');
    }
  }

  return req.body;
}

/**
 * Valida cliente, itens e imagens conforme as restrições das tabelas físicas de orçamento.
 * @param {object} dados Objeto JSON com cliente, observações e itens do pedido.
 * @param {object[]} arquivos Arquivos multipart já verificados e associados a um índice de item.
 * @returns {{cliente: object, observacoes: string|null, itens: object[]}} Dados normalizados para persistência.
 * Requisitos: UC-05/RF.05 e UC-10/RF.10; tabelas clientes, solicitacoes_orcamento e itens_orcamento.
 */
function validarDadosSolicitacao(dados, arquivos) {
  // Recusa corpos ausentes, arrays ou outros tipos que não correspondam ao contrato JSON.
  if (!dados || typeof dados !== 'object' || Array.isArray(dados)) {
    throw new ErroHttp(400, 'Envie os dados do cliente e do orçamento.');
  }

  if (!dados.cliente || typeof dados.cliente !== 'object' || Array.isArray(dados.cliente)) {
    throw new ErroHttp(400, 'O objeto cliente é obrigatório.');
  }

  // Valida campos obrigatórios e limites VARCHAR definidos para a tabela clientes.
  const cliente = {
    nome: validarTexto(dados.cliente.nome, 'cliente.nome', 150, true),
    telefone: validarTexto(dados.cliente.telefone, 'cliente.telefone', 20, true),
    email: validarTexto(dados.cliente.email, 'cliente.email', 150),
  };

  if (cliente.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cliente.email)) {
    throw new ErroHttp(400, 'O campo cliente.email deve conter um endereço válido.');
  }

  // O caso de uso permite campos opcionais; a lista de itens pode ser omitida.
  const itensRecebidos = dados.itens ?? [];

  if (!Array.isArray(itensRecebidos)) {
    throw new ErroHttp(400, 'O campo itens deve ser uma lista.');
  }

  // Confere cada item contra as colunas e restrições da tabela itens_orcamento.
  const itens = itensRecebidos.map((item, indice) => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      throw new ErroHttp(400, `O item ${indice} deve ser um objeto.`);
    }

    const quantidade = item.quantidade;

    if (!Number.isSafeInteger(quantidade) || quantidade < 1) {
      throw new ErroHttp(400, `A quantidade do item ${indice} deve ser um inteiro positivo.`);
    }

    return {
      id_produto: converterIdPositivo(item.id_produto, `itens[${indice}].id_produto`),
      quantidade,
      tamanho: validarTexto(item.tamanho, `itens[${indice}].tamanho`, 50),
      cor: validarTexto(item.cor, `itens[${indice}].cor`, 50),
      observacoes_personalizacao: validarObservacao(
        item.observacoes_personalizacao,
        `itens[${indice}].observacoes_personalizacao`,
      ),
      referencia_arte: validarTexto(
        item.referencia_arte,
        `itens[${indice}].referencia_arte`,
        255,
      ),
    };
  });

  // Liga cada imagem ao item correspondente e define o caminho salvo no campo referencia_arte.
  for (const arquivo of arquivos) {
    if (arquivo.indiceItem >= itens.length) {
      throw new ErroHttp(400, 'Cada imagem deve corresponder a um item existente do orçamento.');
    }

    if (itens[arquivo.indiceItem].referencia_arte) {
      throw new ErroHttp(
        400,
        'Use um arquivo ou um caminho em referencia_arte para cada item, não ambos.',
      );
    }

    itens[arquivo.indiceItem].referencia_arte =
      `uploads/referencias/${arquivo.filename}`;
  }

  return {
    cliente,
    observacoes: validarObservacao(dados.observacoes, 'observacoes'),
    itens,
  };
}

/**
 * Cria handlers HTTP para validar e registrar solicitações de orçamento.
 * @param {import('mysql2/promise').Pool} pool Pool usado para persistir o orçamento.
 * @returns {{criar: Function}} Controller com handler POST de solicitação.
 * Requisitos: UC-05/RF.05 e UC-10/RF.10; tabelas clientes, solicitacoes_orcamento e itens_orcamento.
 */
export function criarControllerOrcamentos(pool) {
  return {
    /**
     * Valida o formulário e solicita gravação transacional de cliente, solicitação e itens.
     * @param {import('express').Request} req Corpo JSON ou multipart e arquivos de referência opcionais.
     * @param {import('express').Response} res Resposta HTTP JSON com o identificador criado.
     * @returns {Promise<void>} Envia HTTP 201 ou remove anexos e encaminha falha ao middleware.
     * Requisitos: UC-05/RF.05 e UC-10/RF.10; tabelas clientes, solicitacoes_orcamento e itens_orcamento.
     */
    criar: tratarAssincrono(async (req, res) => {
      const arquivos = Array.isArray(req.files) ? req.files : [];

      // Se validação ou banco falhar, remove arquivos para não deixar referências sem solicitação.
      try {
        const dadosRecebidos = lerDadosSolicitacao(req);
        const dadosValidados = validarDadosSolicitacao(dadosRecebidos, arquivos);
        const solicitacao = await criarSolicitacaoOrcamento(pool, dadosValidados);

        res.status(201).json(solicitacao);
      } catch (erro) {
        await removerArquivos(req.arquivosReferenciaSalvos ?? []);
        throw erro;
      }
    }),
  };
}
