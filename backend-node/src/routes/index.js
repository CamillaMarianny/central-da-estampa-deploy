import { Router } from 'express';
import { criarRotasCategorias } from './categorias.routes.js';
import { criarRotasSolicitacoes } from './solicitacoes.routes.js';
import { criarRotasPortfolio } from './portfolio.routes.js';
import { criarRotasProdutos } from './produtos.routes.js';
import { criarRotasWhatsapp } from './whatsapp.routes.js';

/**
 * Monta o roteador principal com apenas os recursos REST sustentados pelo banco documentado.
 * @param {{pool: import('mysql2/promise').Pool, diretorioUploads: string, whatsappTelefone: string,
 * limiteArquivos: number, limiteBytes: number}} opcoes Dependências e configurações injetadas pela aplicação.
 * @returns {import('express').Router} Roteador a ser montado sob o prefixo /api.
 * Requisitos: UC-01 a UC-06, UC-08 e UC-10; sem rota para UC-07, UC-09 ou UC-11 por ausência
 * de entidades correspondentes no modelo físico fornecido.
 */
export function criarRotasApi(opcoes) {
  const rotas = Router();
  // UC-01/RF.01: consulta das categorias que organizam a vitrine.
  rotas.use('/categorias', criarRotasCategorias(opcoes.pool));
  // UC-01, UC-02, UC-04 e UC-08: lista, detalhes, variações, busca e filtros de produto.
  rotas.use('/produtos', criarRotasProdutos(opcoes.pool));
  // UC-03/RF.03: contato com o atendimento comercial pelo WhatsApp.
  rotas.use('/whatsapp', criarRotasWhatsapp(opcoes.pool, opcoes.whatsappTelefone));
  // UC-05/RF.05 e UC-10/RF.10: gravação do pedido e recebimento opcional de referências.
  rotas.use(
    '/solicitacoes-orcamento',
    criarRotasSolicitacoes(opcoes.pool, opcoes),
  );
  // UC-06/RF.06: consulta dos trabalhos ativos da tabela portfolio.
  rotas.use('/portfolio', criarRotasPortfolio(opcoes.pool));
  return rotas;
}
