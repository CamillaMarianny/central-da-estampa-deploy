import mysql from 'mysql2/promise';

/**
 * Cria o pool compartilhado de conexões MySQL para as sete tabelas físicas do relatório.
 * @returns {import('mysql2/promise').Pool} Pool assíncrono consumido pelos modelos e pelo servidor.
 * Tabelas: categorias, produtos, produto_imagens, clientes, solicitacoes_orcamento,
 * itens_orcamento e portfolio. Sem associação funcional direta a um RF ou UC específico.
 */
const pool = mysql.createPool({
  // Lê os parâmetros de conexão do ambiente e mantém padrões somente para desenvolvimento local.
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER ?? 'root',
  password: process.env.DB_SENHA ?? '',
  database: process.env.DB_NOME ?? 'central_da_estampa',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4',
  timezone: 'Z',
});

export default pool;
