import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { criarRotasApi } from './routes/index.js';
import { ErroHttp, tratarErroApi } from './middlewares/erros.js';
import { prepararDiretorioUploads } from './middlewares/upload-referencias.js';

const diretorioAtual = path.dirname(fileURLToPath(import.meta.url));

/**
 * Cria e configura a aplicação Express e registra os middlewares e recursos REST.
 * @param {object} opcoes Pool MySQL e configurações opcionais de uploads, CORS e WhatsApp.
 * @returns {Promise<import('express').Express>} Aplicação Express pronta para ser iniciada.
 * Requisitos: UC-01 a UC-06 e UC-08 a UC-10, nos limites suportados pelas sete tabelas;
 * infraestrutura sem associação funcional direta a RF.11 ou UC-11.
 */
export async function criarAplicacao(opcoes) {
  if (!opcoes?.pool) {
    throw new Error('A aplicação precisa receber o pool de conexão do MySQL.');
  }

  // Prepara o diretório usado para as referências de arte descritas em itens_orcamento.
  const diretorioUploads =
    opcoes.diretorioUploads ?? path.resolve(diretorioAtual, '..', 'uploads', 'referencias');
  await prepararDiretorioUploads(diretorioUploads);

  const aplicacao = express();
  // Restringe origens de navegador às URLs informadas, preservando chamadas sem cabeçalho Origin.
  const origens =
    opcoes.origens ??
    (process.env.CORS_ORIGENS ?? 'http://localhost:5173,http://127.0.0.1:5173')
      .split(',')
      // Remove espaços acidentais para comparar a origem de forma exata.
      .map((origem) => origem.trim())
      .filter(Boolean);

  aplicacao.disable('x-powered-by');
  // Define cabeçalhos HTTP de segurança antes de expor as rotas.
  aplicacao.use(helmet());
  aplicacao.use(
    cors({
      // Autoriza origens explicitamente configuradas e encaminha bloqueios ao tratamento de erros.
      // @param {string|undefined} origem Cabeçalho Origin enviado pelo navegador.
      // @param {Function} callback Retorno do CORS para autorizar a requisição ou informar erro.
      origin: (origem, callback) => {
        if (!origem || origens.includes(origem)) {
          return callback(null, true);
        }

        return callback(new ErroHttp(403, 'A origem não está autorizada a acessar a API.'));
      },
    }),
  );
  // Limita o corpo de requisições JSON, utilizado pelo formulário de orçamento (UC-05, RF.05).
  aplicacao.use(express.json({ limit: '128kb' }));
  aplicacao.use(
    '/api',
    criarRotasApi({
      pool: opcoes.pool,
      diretorioUploads,
      whatsappTelefone: opcoes.whatsappTelefone ?? process.env.WHATSAPP_TELEFONE ?? '5561993401162',
      limiteArquivos:
        opcoes.limiteArquivos ?? Number(process.env.UPLOAD_MAXIMO_ARQUIVOS ?? 10),
      limiteBytes:
        opcoes.limiteBytes ?? Number(process.env.UPLOAD_MAXIMO_BYTES ?? 5 * 1024 * 1024),
    }),
  );

  // Informa explicitamente quando uma URL não corresponde a um recurso documentado.
  // Nenhuma rota genérica é criada para UC-07, UC-09 ou UC-11 sem suporte no modelo físico.
  // @param {import('express').Request} req Requisição que não corresponde a uma rota registrada.
  // @param {import('express').Response} res Resposta 404 em JSON.
  aplicacao.use((req, res) => {
    res.status(404).json({ erro: 'Rota não encontrada.' });
  });

  // Centraliza erros de validação, upload e operação de banco para todas as rotas.
  aplicacao.use(tratarErroApi);
  return aplicacao;
}
