import { Router } from 'express';
import { criarControllerPortfolio } from '../controllers/portfolio.controller.js';

/**
 * Registra a rota de leitura da galeria de trabalhos realizados pela empresa.
 * @param {import('mysql2/promise').Pool} pool Pool injetado no controller do portfólio.
 * @returns {import('express').Router} Roteador com o endpoint GET /api/portfolio.
 * Requisito: UC-06/RF.06; tabelas portfolio e produtos.
 */
export function criarRotasPortfolio(pool) {
  const rotas = Router();
  const controller = criarControllerPortfolio(pool);
  // GET retorna somente registros ativos da tabela portfolio.
  rotas.get('/', controller.listar);
  return rotas;
}
