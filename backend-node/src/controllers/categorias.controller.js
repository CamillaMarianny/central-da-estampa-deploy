import { listarCategoriasAtivas } from '../models/categorias.model.js';
import { tratarAssincrono } from '../middlewares/erros.js';

/**
 * Cria os handlers HTTP relacionados à leitura das categorias do catálogo.
 * @param {import('mysql2/promise').Pool} pool Pool usado pelo modelo categorias.
 * @returns {{listar: Function}} Controller com handler para listar categorias ativas.
 * Requisito: UC-01/RF.01; tabela categorias.
 */
export function criarControllerCategorias(pool) {
  return {
    /**
     * Responde com as categorias ativas ordenadas pelo modelo.
     * @param {import('express').Request} req Requisição GET recebida; não exige parâmetros.
     * @param {import('express').Response} res Resposta HTTP JSON.
     * @returns {Promise<void>} Envia HTTP 200 e a lista de categorias.
     * Requisito: UC-01/RF.01; tabela categorias.
     */
    listar: tratarAssincrono(async (req, res) => {
      const categorias = await listarCategoriasAtivas(pool);
      res.status(200).json(categorias);
    }),
  };
}
