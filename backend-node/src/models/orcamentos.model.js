import { ErroHttp } from '../middlewares/erros.js';

/**
 * Valida produtos e persiste cliente, solicitação e itens em uma transação MySQL indivisível.
 * @param {import('mysql2/promise').Pool} pool Pool do banco com as tabelas de orçamento.
 * @param {{cliente: object, observacoes: string|null, itens: object[]}} dados Dados já validados pelo controller.
 * @returns {Promise<{id_solicitacao: number, status: string}>} Identificador e status inicial da solicitação criada.
 * Requisitos: UC-05/RF.05 e UC-10/RF.10; tabelas clientes, solicitacoes_orcamento,
 * itens_orcamento e produtos.
 */
export async function criarSolicitacaoOrcamento(pool, dados) {
  // Reserva uma conexão dedicada para manter todas as instruções na mesma transação.
  const conexao = await pool.getConnection();

  try {
    // Abre a transação antes de verificar produtos e criar registros relacionados.
    await conexao.beginTransaction();

    if (dados.itens.length > 0) {
      // Carrega produto e quantidade mínima para todas as linhas recebidas em uma consulta.
      const idsProdutos = [...new Set(dados.itens.map((item) => item.id_produto))];
      const marcadores = idsProdutos.map(() => '?').join(', ');
      const [produtos] = await conexao.execute(
        `SELECT id_produto, quantidade_minima
           FROM produtos
          WHERE ativo = TRUE AND id_produto IN (${marcadores})`,
        idsProdutos,
      );
      const produtosPorId = new Map(
        produtos.map((produto) => [produto.id_produto, produto]),
      );

      // Rejeita itens indisponíveis ou abaixo da quantidade mínima cadastrada em produtos.
      for (const item of dados.itens) {
        const produto = produtosPorId.get(item.id_produto);

        if (!produto) {
          throw new ErroHttp(400, `O produto ${item.id_produto} não está disponível.`);
        }

        if (item.quantidade < produto.quantidade_minima) {
          throw new ErroHttp(
            400,
            `A quantidade do produto ${item.id_produto} deve ser de pelo menos ${produto.quantidade_minima}.`,
          );
        }
      }
    }

    // Registra primeiro o cliente para obter a chave estrangeira da solicitação.
    const [cliente] = await conexao.execute(
      `INSERT INTO clientes (nome, telefone, email)
       VALUES (?, ?, ?)`,
      [dados.cliente.nome, dados.cliente.telefone, dados.cliente.email],
    );
    // O esquema físico atribui automaticamente o estado inicial pendente à solicitação.
    const [solicitacao] = await conexao.execute(
      `INSERT INTO solicitacoes_orcamento (id_cliente, observacoes)
       VALUES (?, ?)`,
      [cliente.insertId, dados.observacoes],
    );

    // Persiste cada item, incluindo caminho de imagem quando enviado pelo UC-10.
    for (const item of dados.itens) {
      await conexao.execute(
        `INSERT INTO itens_orcamento
          (id_solicitacao, id_produto, quantidade, tamanho, cor,
           observacoes_personalizacao, referencia_arte)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          solicitacao.insertId,
          item.id_produto,
          item.quantidade,
          item.tamanho,
          item.cor,
          item.observacoes_personalizacao,
          item.referencia_arte,
        ],
      );
    }

    // Confirma cliente, solicitação e itens juntos somente após todas as inserções.
    await conexao.commit();
    return { id_solicitacao: solicitacao.insertId, status: 'pendente' };
  } catch (erro) {
    // Desfaz alterações parciais para evitar cliente ou solicitação sem seus itens.
    try {
      await conexao.rollback();
    } catch (erroRollback) {
      console.error('Falha ao desfazer a transação do orçamento:', erroRollback);
    }

    throw erro;
  } finally {
    // Devolve a conexão ao pool mesmo quando validação ou consulta falha.
    conexao.release();
  }
}
