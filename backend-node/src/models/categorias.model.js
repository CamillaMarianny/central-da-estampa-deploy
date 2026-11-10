/**
 * Busca no MySQL as categorias habilitadas para organizar o catálogo público.
 * @param {import('mysql2/promise').Pool} pool Pool de conexões do banco central_da_estampa.
 * @returns {Promise<object[]>} Categorias ativas ordenadas pelo nome.
 * Requisito: UC-01/RF.01; tabela categorias.
 */
export async function listarCategoriasAtivas(pool) {
  // Seleciona somente colunas da tabela física e oculta categorias inativas do catálogo.
  const [categorias] = await pool.execute(
    `SELECT id_categoria, nome, descricao, ativo, criado_em, atualizado_em
       FROM categorias
      WHERE ativo = TRUE
      ORDER BY nome`,
  );

  return categorias;
}
