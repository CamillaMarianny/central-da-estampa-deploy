import { Router } from 'express';
import { criarControllerOrcamentos } from '../controllers/orcamentos.controller.js';
import {
  criarUploadReferencias,
  validarArquivosReferencia,
} from '../middlewares/upload-referencias.js';

/**
 * Registra a rota POST de orçamento com suporte a JSON e referências de imagem multipart.
 * @param {import('mysql2/promise').Pool} pool Pool injetado no controller de solicitações.
 * @param {{diretorioUploads: string, limiteArquivos: number, limiteBytes: number}} opcoes Configuração do armazenamento de anexos.
 * @returns {import('express').Router} Roteador com o endpoint POST /api/solicitacoes-orcamento.
 * Requisitos: UC-05/RF.05 e UC-10/RF.10; tabelas clientes, solicitacoes_orcamento e itens_orcamento.
 */
export function criarRotasSolicitacoes(pool, opcoes) {
  const rotas = Router();
  const controller = criarControllerOrcamentos(pool);
  // Configura as restrições do middleware com os limites definidos na aplicação.
  const receberArquivos = criarUploadReferencias(opcoes.diretorioUploads, {
    limiteArquivos: opcoes.limiteArquivos,
    limiteBytes: opcoes.limiteBytes,
  });

  // A ordem garante recepção, validação do conteúdo binário e só então processamento do pedido.
  rotas.post('/', receberArquivos, validarArquivosReferencia, controller.criar);
  return rotas;
}
