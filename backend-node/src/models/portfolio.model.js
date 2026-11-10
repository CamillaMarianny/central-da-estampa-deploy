/**
 * Consulta os trabalhos ativos do portfólio e, quando existir, o nome do produto associado.
 * @param {import('mysql2/promise').Pool} pool Pool do banco central_da_estampa.
 * @returns {Promise<object[]>} Trabalhos ordenados por data recente, incluindo produto opcional.
 * Requisitos: UC-06/RF.06; tabelas portfolio e produtos.
 */
export async function listarPortfolioAtivo(pool) {
  // LEFT JOIN conserva trabalhos de portfolio cujo produto relacionado foi removido.
  const [trabalhos] = await pool.execute(
    `SELECT p.id_portfolio, p.id_produto, p.titulo, p.descricao, p.url_imagem,
            p.data_publicacao, p.ativo, pr.nome AS produto_nome
       FROM portfolio AS p
       LEFT JOIN produtos AS pr ON pr.id_produto = p.id_produto
      WHERE p.ativo = TRUE
      ORDER BY p.data_publicacao DESC, p.id_portfolio DESC`,
  );

  return trabalhos;
}
