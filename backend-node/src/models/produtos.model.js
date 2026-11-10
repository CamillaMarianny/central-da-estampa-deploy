/**
 * Consulta imagens relacionadas a um conjunto de produtos sem criar entidade adicional.
 * @param {import('mysql2/promise').Pool} pool Pool do banco com a tabela produto_imagens.
 * @param {number[]} idsProdutos Identificadores dos produtos cujas imagens serão consultadas.
 * @returns {Promise<object[]>} Imagens ordenadas com principal primeiro e produto relacionado.
 * Requisitos: UC-01/RF.01, UC-02/RF.02 e UC-06/RF.06; tabela produto_imagens.
 */
export async function listarImagensDosProdutos(pool, idsProdutos) {
  // Evita executar SQL com uma lista IN vazia quando o catálogo não tem produtos.
  if (idsProdutos.length === 0) {
    return [];
  }

  // Cria um marcador parametrizado para cada identificador, sem concatenar valores recebidos.
  const marcadores = idsProdutos.map(() => '?').join(', ');
  const [imagens] = await pool.execute(
    `SELECT id_imagem, id_produto, url_imagem, texto_alternativo,
            imagem_principal, criado_em
       FROM produto_imagens
      WHERE id_produto IN (${marcadores})
      ORDER BY imagem_principal DESC, id_imagem`,
    idsProdutos,
  );

  return imagens;
}

/**
 * Lista produtos ativos por categoria, tipo de tecido e palavra-chave e agrega suas imagens.
 * @param {import('mysql2/promise').Pool} pool Pool do banco central_da_estampa.
 * @param {{categoriaId: number|null, tipoTecido: string|null, busca: string|null}} filtros Filtros opcionais já validados.
 * @returns {Promise<object[]>} Produtos ativos com nome da categoria e lista de imagens.
 * Requisitos: UC-01/RF.01 e UC-08/RF.08; tabelas produtos, categorias e produto_imagens.
 */
export async function listarProdutos(pool, filtros) {
  // A disponibilidade pública depende tanto do estado ativo do produto quanto da categoria.
  const condicoes = ['p.ativo = TRUE', 'c.ativo = TRUE'];
  const valores = [];

  // Adiciona somente os filtros enviados, mantendo os valores em parâmetros preparados.
  if (filtros.categoriaId !== null) {
    condicoes.push('p.id_categoria = ?');
    valores.push(filtros.categoriaId);
  }

  if (filtros.tipoTecido !== null) {
    condicoes.push('p.tipo_tecido LIKE ?');
    valores.push(`%${filtros.tipoTecido}%`);
  }

  if (filtros.busca !== null) {
    condicoes.push('(p.nome LIKE ? OR p.descricao LIKE ?)');
    valores.push(`%${filtros.busca}%`, `%${filtros.busca}%`);
  }

  // Executa consulta preparada para evitar interpolar conteúdo de busca na instrução SQL.
  const [produtos] = await pool.execute(
    `SELECT p.id_produto, p.id_categoria, p.nome, p.descricao, p.tipo_tecido,
            p.cores_disponiveis, p.tamanhos_disponiveis, p.quantidade_minima,
            p.ativo, p.criado_em, p.atualizado_em, c.nome AS categoria_nome
       FROM produtos AS p
       INNER JOIN categorias AS c ON c.id_categoria = p.id_categoria
      WHERE ${condicoes.join(' AND ')}
      ORDER BY c.nome, p.nome`,
    valores,
  );

  // Busca as imagens em uma consulta agrupada e evita consulta individual por produto.
  const imagens = await listarImagensDosProdutos(
    pool,
    produtos.map((produto) => produto.id_produto),
  );
  const imagensPorProduto = new Map();

  // Agrupa registros de produto_imagens pela chave estrangeira id_produto.
  for (const imagem of imagens) {
    const lista = imagensPorProduto.get(imagem.id_produto) ?? [];
    lista.push(imagem);
    imagensPorProduto.set(imagem.id_produto, lista);
  }

  return produtos.map((produto) => ({
    ...produto,
    imagens: imagensPorProduto.get(produto.id_produto) ?? [],
  }));
}

/**
 * Busca detalhes, opções de variação e imagens de um produto publicamente disponível.
 * @param {import('mysql2/promise').Pool} pool Pool do banco central_da_estampa.
 * @param {number} idProduto Chave primária validada do produto solicitado.
 * @returns {Promise<object|null>} Produto com imagens ou null quando não existe ou está inativo.
 * Requisitos: UC-02/RF.02 e UC-04/RF.04; tabelas produtos, categorias e produto_imagens.
 */
export async function buscarProdutoAtivo(pool, idProduto) {
  // Confere também se a categoria do produto está ativa antes de expor seus detalhes.
  const [produtos] = await pool.execute(
    `SELECT p.id_produto, p.id_categoria, p.nome, p.descricao, p.tipo_tecido,
            p.cores_disponiveis, p.tamanhos_disponiveis, p.quantidade_minima,
            p.ativo, p.criado_em, p.atualizado_em, c.nome AS categoria_nome
       FROM produtos AS p
       INNER JOIN categorias AS c ON c.id_categoria = p.id_categoria
      WHERE p.id_produto = ? AND p.ativo = TRUE AND c.ativo = TRUE`,
    [idProduto],
  );

  // Retorna null para que o controller responda com o recurso indisponível.
  if (produtos.length === 0) {
    return null;
  }

  const imagens = await listarImagensDosProdutos(pool, [idProduto]);
  return { ...produtos[0], imagens };
}

/**
 * Consulta o nome de um produto ativo usado na mensagem pré-preenchida de contato.
 * @param {import('mysql2/promise').Pool} pool Pool do banco central_da_estampa.
 * @param {number} idProduto Chave primária validada do produto mencionado pelo cliente.
 * @returns {Promise<object|null>} Registro com nome do produto, ou null se indisponível.
 * Requisito: UC-03/RF.03; tabela produtos.
 */
export async function buscarProdutoParaContato(pool, idProduto) {
  const [produtos] = await pool.execute(
    `SELECT nome
       FROM produtos
      WHERE id_produto = ? AND ativo = TRUE`,
    [idProduto],
  );

  return produtos[0] ?? null;
}
