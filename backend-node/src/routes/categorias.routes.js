import { Router } from 'express';
import { criarControllerCategorias } from '../controllers/categorias.controller.js';

/**
 * Registra as rotas HTTP de leitura das categorias do catálogo.
 * @param {import('mysql2/promise').Pool} pool Pool injetado no controller de categorias.
 * @returns {import('express').Router} Roteador com o endpoint GET /api/categorias.
 * Requisito: UC-01/RF.01; tabela categorias. Não cria operações administrativas adicionais.
 */
export function criarRotasCategorias(pool) {
  const rotas = Router();
  const controller = criarControllerCategorias(pool);
  // GET sem identificador lista as categorias ativas disponíveis no catálogo.
  rotas.get('/', controller.listar);
  return rotas;
}
