import {
  buscarProdutoAtivo,
  listarProdutos,
} from '../models/produtos.model.js';
import { ErroHttp, tratarAssincrono } from '../middlewares/erros.js';
import {
  converterIdPositivo,
  validarTexto,
} from '../middlewares/validacoes.js';

/**
 * Cria os handlers HTTP de catálogo, busca, filtros e detalhes dos produtos.
 * @param {import('mysql2/promise').Pool} pool Pool usado pelo modelo de produtos.
 * @returns {{listar: Function, detalhar: Function}} Handlers para lista e detalhe de produto.
 * Requisitos: UC-01/RF.01, UC-02/RF.02, UC-04/RF.04 e UC-08/RF.08.
 * Tabelas: produtos, categorias e produto_imagens.
 */
export function criarControllerProdutos(pool) {
  return {
    /**
     * Lê e valida os filtros opcionais do catálogo e retorna produtos com categorias e imagens.
     * @param {import('express').Request} req Requisição GET com categoria_id, tipo_tecido e busca opcionais.
     * @param {import('express').Response} res Resposta JSON com os produtos encontrados.
     * @returns {Promise<void>} Envia HTTP 200 com a lista filtrada.
     * Requisitos: UC-01/RF.01 e UC-08/RF.08; tabelas produtos, categorias e produto_imagens.
     */
    listar: tratarAssincrono(async (req, res) => {
      // Converte filtros de entrada para os tipos e limites aceitos pelo modelo e pelas colunas.
      const filtros = {
        categoriaId:
          req.query.categoria_id === undefined
            ? null
            : converterIdPositivo(req.query.categoria_id, 'categoria_id'),
        tipoTecido: validarTexto(req.query.tipo_tecido, 'tipo_tecido', 100),
        busca: validarTexto(req.query.busca, 'busca', 150),
      };

      const produtos = await listarProdutos(pool, filtros);
      res.status(200).json(produtos);
    }),

    /**
     * Consulta detalhes de um produto ativo, inclusive variações e imagens relacionadas.
     * @param {import('express').Request} req Requisição GET cujo parâmetro de rota id identifica o produto.
     * @param {import('express').Response} res Resposta JSON com detalhes ou erro HTTP 404.
     * @returns {Promise<void>} Envia HTTP 200 com o produto ou propaga erro de recurso indisponível.
     * Requisitos: UC-02/RF.02 e UC-04/RF.04; tabelas produtos, categorias e produto_imagens.
     */
    detalhar: tratarAssincrono(async (req, res) => {
      const idProduto = converterIdPositivo(req.params.id, 'id');
      const produto = await buscarProdutoAtivo(pool, idProduto);

      if (!produto) {
        throw new ErroHttp(404, 'Produto não encontrado ou indisponível.');
      }

      res.status(200).json(produto);
    }),
  };
}
