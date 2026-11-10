import { buscarProdutoParaContato } from '../models/produtos.model.js';
import { ErroHttp, tratarAssincrono } from '../middlewares/erros.js';
import { converterIdPositivo } from '../middlewares/validacoes.js';

/**
 * Cria o controller para redirecionar o cliente ao atendimento comercial pelo WhatsApp.
 * @param {import('mysql2/promise').Pool} pool Pool usado para consultar o nome do produto opcional.
 * @param {string} telefoneComercial Número WhatsApp internacional configurado sem símbolos.
 * @returns {{redirecionar: Function}} Controller com handler HTTP de redirecionamento.
 * Requisito: UC-03/RF.03; tabela produtos quando id_produto é informado.
 */
export function criarControllerWhatsapp(pool, telefoneComercial) {
  return {
    /**
     * Monta a mensagem genérica ou contextual e envia redirecionamento para wa.me.
     * @param {import('express').Request} req Requisição GET com id_produto opcional.
     * @param {import('express').Response} res Resposta HTTP com status 302 e cabeçalho Location.
     * @returns {Promise<void>} Redireciona ao WhatsApp ou propaga erro de configuração/produto.
     * Requisito: UC-03/RF.03; tabela produtos.
     */
    redirecionar: tratarAssincrono(async (req, res) => {
      // Confirma formato de telefone internacional antes de incluí-lo no endereço externo.
      if (!/^\d{10,15}$/.test(telefoneComercial)) {
        throw new Error('O número comercial do WhatsApp não está configurado corretamente.');
      }

      // Mantém a mensagem genérica do fluxo alternativo quando não há produto selecionado.
      let mensagem = 'Olá, gostaria de informações e de um orçamento.';

      if (req.query.id_produto !== undefined) {
        // Consulta somente o nome do produto ativo para não aceitar texto arbitrário no contexto.
        const idProduto = converterIdPositivo(req.query.id_produto, 'id_produto');
        const produto = await buscarProdutoParaContato(pool, idProduto);

        if (!produto) {
          throw new ErroHttp(404, 'Produto não encontrado ou indisponível.');
        }

        mensagem = `Olá, gostaria de informações e de um orçamento para ${produto.nome}.`;
      }

      // Codifica a mensagem para URL para preservar acentos, espaços e pontuação no WhatsApp.
      const destino = `https://wa.me/${telefoneComercial}?text=${encodeURIComponent(mensagem)}`;
      res.redirect(302, destino);
    }),
  };
}
