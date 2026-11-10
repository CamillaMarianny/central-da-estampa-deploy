import { Router } from 'express';
import { criarControllerProdutos } from '../controllers/produtos.controller.js';

/**
 * Registra as rotas de listagem e consulta individual de produtos do catálogo.
 * @param {import('mysql2/promise').Pool} pool Pool injetado no controller de produtos.
 * @returns {import('express').Router} Roteador com GET de coleção e GET por identificador.
 * Requisitos: UC-01/RF.01, UC-02/RF.02, UC-04/RF.04 e UC-08/RF.08.
 * Tabelas: produtos, categorias e produto_imagens.
 */
export function criarRotasProdutos(pool) {
  const rotas = Router();
  const controller = criarControllerProdutos(pool);
  // GET de coleção aceita filtros opcionais para busca e organização da vitrine.
  rotas.get('/', controller.listar);
  // GET por identificador apresenta detalhes, variações e imagens do produto.
  rotas.get('/:id', controller.detalhar);
  return rotas;
}
