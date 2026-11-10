import { Router } from 'express';
import { criarControllerWhatsapp } from '../controllers/whatsapp.controller.js';

/**
 * Registra a rota GET de redirecionamento ao número comercial do WhatsApp.
 * @param {import('mysql2/promise').Pool} pool Pool para consultar o produto opcional da mensagem.
 * @param {string} telefoneComercial Número internacional configurado sem pontuação.
 * @returns {import('express').Router} Roteador com o endpoint GET /api/whatsapp.
 * Requisito: UC-03/RF.03; tabela produtos quando id_produto for fornecido.
 */
export function criarRotasWhatsapp(pool, telefoneComercial) {
  const rotas = Router();
  const controller = criarControllerWhatsapp(pool, telefoneComercial);
  // A consulta id_produto é opcional para cobrir o fluxo genérico previsto no caso de uso.
  rotas.get('/', controller.redirecionar);
  return rotas;
}
