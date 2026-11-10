import { listarPortfolioAtivo } from '../models/portfolio.model.js';
import { tratarAssincrono } from '../middlewares/erros.js';

/**
 * Cria o controller de leitura da galeria de trabalhos realizados pela empresa.
 * @param {import('mysql2/promise').Pool} pool Pool usado pelo modelo do portfólio.
 * @returns {{listar: Function}} Controller com handler HTTP para listar trabalhos ativos.
 * Requisito: UC-06/RF.06; tabelas portfolio e produtos.
 */
export function criarControllerPortfolio(pool) {
  return {
    /**
     * Envia ao cliente os registros ativos do portfólio e seu produto relacionado, se houver.
     * @param {import('express').Request} req Requisição GET sem parâmetros obrigatórios.
     * @param {import('express').Response} res Resposta HTTP JSON.
     * @returns {Promise<void>} Envia HTTP 200 com a lista retornada pelo modelo.
     * Requisito: UC-06/RF.06; tabelas portfolio e produtos.
     */
    listar: tratarAssincrono(async (req, res) => {
      const trabalhos = await listarPortfolioAtivo(pool);
      res.status(200).json(trabalhos);
    }),
  };
}
