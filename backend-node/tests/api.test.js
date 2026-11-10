import assert from 'node:assert/strict';
import { mkdtemp, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, test } from 'node:test';
import { criarAplicacao } from '../src/app.js';

let servidor;
let endereco;
let diretorioTemporario;

/**
 * Inicializa a API de teste com pool simulado e diretório temporário isolado.
 * @param {object} pool Implementação falsa dos métodos MySQL usados pelo cenário de teste.
 * @param {object} opcoes Configurações opcionais passadas à fábrica da aplicação.
 * @returns {Promise<void>} Promise concluída quando o servidor local estiver aceitando requisições.
 * Requisitos testados conforme cada cenário: UC-01 a UC-06, UC-08 e UC-10.
 */
async function iniciarApi(pool, opcoes = {}) {
  diretorioTemporario = await mkdtemp(path.join(tmpdir(), 'central-estampa-api-'));
  const aplicacao = await criarAplicacao({
    pool,
    diretorioUploads: diretorioTemporario,
    whatsappTelefone: '5561993401162',
    ...opcoes,
  });
  servidor = aplicacao.listen(0);
  // Aguarda o evento de escuta para que fetch use uma porta local já atribuída.
  await new Promise((resolver) => servidor.once('listening', resolver));
  endereco = `http://127.0.0.1:${servidor.address().port}`;
}

/**
 * Encerra recursos criados pelos testes sem tocar em arquivos fora do diretório temporário.
 * @returns {Promise<void>} Promise concluída após fechar o servidor e apagar os anexos de teste.
 * Requisito: limpeza do ambiente de testes; sem associação a RF ou UC de produção.
 */
async function finalizarApi() {
  if (servidor) {
    // Aguarda o callback de fechamento e propaga eventual falha do servidor HTTP de teste.
    await new Promise((resolver, rejeitar) => {
      servidor.close((erro) => (erro ? rejeitar(erro) : resolver()));
    });
    servidor = undefined;
  }

  if (diretorioTemporario) {
    // Remove apenas o diretório temporário criado por iniciarApi para o cenário atual.
    await rm(diretorioTemporario, { recursive: true, force: true });
    diretorioTemporario = undefined;
  }
}

// Reinicializa o estado compartilhado antes de cada cenário independente.
beforeEach(() => {
  servidor = undefined;
  endereco = undefined;
  diretorioTemporario = undefined;
});

// Garante que servidor e arquivos temporários sejam liberados após cada cenário.
afterEach(finalizarApi);

/**
 * Verifica a resposta da consulta de categorias ativas com banco simulado.
 * @returns {Promise<void>} Conclui o cenário se GET responder HTTP 200 com as categorias esperadas.
 * Requisito: UC-01/RF.01; tabela categorias.
 */
test('GET /api/categorias retorna categorias ativas do banco', async () => {
  const pool = {
    // Simula execução MySQL e confirma que a consulta exclui categorias inativas.
    async execute(sql) {
      assert.match(sql, /FROM categorias/);
      assert.match(sql, /ativo = TRUE/);
      return [[{ id_categoria: 3, nome: 'Camisetas', ativo: 1 }]];
    },
  };
  await iniciarApi(pool);

  const resposta = await fetch(`${endereco}/api/categorias`, {
    headers: { connection: 'close' },
  });

  assert.equal(resposta.status, 200);
  assert.deepEqual(await resposta.json(), [
    { id_categoria: 3, nome: 'Camisetas', ativo: 1 },
  ]);
});

/**
 * Verifica aplicação de filtros e associação de imagens na listagem do catálogo.
 * @returns {Promise<void>} Conclui o cenário se os filtros parametrizados e imagens forem retornados.
 * Requisitos: UC-01/RF.01 e UC-08/RF.08; tabelas produtos, categorias e produto_imagens.
 */
test('GET /api/produtos aplica filtros documentados e agrega imagens', async () => {
  const pool = {
    // Simula as consultas de produtos e suas imagens e verifica parâmetros preparados.
    async execute(sql, valores = []) {
      if (sql.includes('FROM produtos AS p')) {
        assert.deepEqual(valores, [3, '%algodao%', '%camisa%', '%camisa%']);
        return [[
          {
            id_produto: 21,
            id_categoria: 3,
            nome: 'Camiseta',
            categoria_nome: 'Camisetas',
          },
        ]];
      }

      assert.match(sql, /FROM produto_imagens/);
      assert.deepEqual(valores, [21]);
      return [[
        {
          id_imagem: 7,
          id_produto: 21,
          url_imagem: '/camiseta.png',
          imagem_principal: 1,
        },
      ]];
    },
  };
  await iniciarApi(pool);

  const resposta = await fetch(
    `${endereco}/api/produtos?categoria_id=3&tipo_tecido=algodao&busca=camisa`,
    { headers: { connection: 'close' } },
  );

  assert.equal(resposta.status, 200);
  const produtos = await resposta.json();
  assert.equal(produtos[0].id_produto, 21);
  assert.equal(produtos[0].imagens[0].url_imagem, '/camiseta.png');
});

/**
 * Verifica dados detalhados e variações de produto e a listagem de trabalhos de portfólio.
 * @returns {Promise<void>} Conclui o cenário quando os dois endpoints retornarem os dados esperados.
 * Requisitos: UC-02/RF.02, UC-04/RF.04 e UC-06/RF.06; tabelas produtos, produto_imagens e portfolio.
 */
test('GET /api/produtos/:id e GET /api/portfolio retornam dados documentados', async () => {
  const pool = {
    // Devolve os registros esperados de produto, imagens e portfólio sem conectar ao MySQL real.
    async execute(sql, valores = []) {
      if (sql.includes('FROM produtos AS p')) {
        assert.deepEqual(valores, [21]);
        return [[
          {
            id_produto: 21,
            cores_disponiveis: 'Azul, Branco',
            tamanhos_disponiveis: 'P, M, G',
          },
        ]];
      }

      if (sql.includes('FROM produto_imagens')) {
        assert.deepEqual(valores, [21]);
        return [[{ id_imagem: 7, id_produto: 21, url_imagem: '/produto.png' }]];
      }

      assert.match(sql, /FROM portfolio AS p/);
      assert.match(sql, /p\.ativo = TRUE/);
      return [[{ id_portfolio: 9, titulo: 'Pedido personalizado' }]];
    },
  };
  await iniciarApi(pool);

  const respostaProduto = await fetch(`${endereco}/api/produtos/21`, {
    headers: { connection: 'close' },
  });
  const produto = await respostaProduto.json();
  assert.equal(respostaProduto.status, 200);
  assert.equal(produto.cores_disponiveis, 'Azul, Branco');
  assert.equal(produto.tamanhos_disponiveis, 'P, M, G');
  assert.equal(produto.imagens[0].url_imagem, '/produto.png');

  const respostaPortfolio = await fetch(`${endereco}/api/portfolio`, {
    headers: { connection: 'close' },
  });
  assert.equal(respostaPortfolio.status, 200);
  assert.deepEqual(await respostaPortfolio.json(), [
    { id_portfolio: 9, titulo: 'Pedido personalizado' },
  ]);
});

/**
 * Verifica redirecionamento WhatsApp com mensagem contextual e com mensagem genérica.
 * @returns {Promise<void>} Conclui o cenário se os dois fluxos responderem com HTTP 302 correto.
 * Requisito: UC-03/RF.03; tabela produtos no fluxo que contém produto.
 */
test('GET /api/whatsapp gera redirecionamento genérico ou com produto', async () => {
  const pool = {
    // Simula a consulta do nome do produto que compõe a mensagem pré-preenchida.
    async execute(sql, valores = []) {
      assert.match(sql, /FROM produtos/);
      assert.deepEqual(valores, [21]);
      return [[{ nome: 'Camiseta' }]];
    },
  };
  await iniciarApi(pool);

  const respostaProduto = await fetch(`${endereco}/api/whatsapp?id_produto=21`, {
    redirect: 'manual',
    headers: { connection: 'close' },
  });
  const destinoProduto = new URL(respostaProduto.headers.get('location'));
  assert.equal(respostaProduto.status, 302);
  assert.equal(destinoProduto.hostname, 'wa.me');
  assert.match(destinoProduto.searchParams.get('text'), /Camiseta/);

  const respostaGenerica = await fetch(`${endereco}/api/whatsapp`, {
    redirect: 'manual',
    headers: { connection: 'close' },
  });
  assert.equal(respostaGenerica.status, 302);
  assert.match(
    new URL(respostaGenerica.headers.get('location')).searchParams.get('text'),
    /orçamento/,
  );
});

/**
 * Verifica criação transacional da solicitação e vínculo do caminho da imagem ao item do pedido.
 * @returns {Promise<void>} Conclui o cenário se cliente, solicitação e item forem inseridos e confirmados.
 * Requisitos: UC-05/RF.05 e UC-10/RF.10; tabelas clientes, solicitacoes_orcamento e itens_orcamento.
 */
test('POST /api/solicitacoes-orcamento salva cliente, solicitação e item com imagem', async () => {
  const chamadas = [];
  const pool = {
    async getConnection() {
      return {
        // Registra no mock o início da transação do modelo de orçamento.
        async beginTransaction() {
          chamadas.push('iniciar');
        },
        // Simula consultas e inserções parametrizadas nas tabelas físicas do orçamento.
        async execute(sql, valores = []) {
          chamadas.push({ sql, valores });

          if (sql.includes('SELECT id_produto, quantidade_minima')) {
            return [[{ id_produto: 21, quantidade_minima: 3 }]];
          }

          if (sql.includes('INSERT INTO clientes')) {
            return [{ insertId: 41 }];
          }

          if (sql.includes('INSERT INTO solicitacoes_orcamento')) {
            return [{ insertId: 51 }];
          }

          if (sql.includes('INSERT INTO itens_orcamento')) {
            return [{ insertId: 61 }];
          }

          throw new Error('Consulta não prevista no teste.');
        },
        // Registra a confirmação da transação, exigida para persistir o orçamento completo.
        async commit() {
          chamadas.push('confirmar');
        },
        // Registra o rollback para verificar o caminho de falha do modelo.
        async rollback() {
          chamadas.push('desfazer');
        },
        // Confirma que a conexão liberada retorna ao pool após a operação.
        release() {
          chamadas.push('liberar');
        },
      };
    },
  };
  await iniciarApi(pool);

  const formulario = new FormData();
  formulario.set(
    'dados',
    JSON.stringify({
      cliente: {
        nome: 'Cliente de teste',
        telefone: '61999999999',
      },
      itens: [{ id_produto: 21, quantidade: 3 }],
    }),
  );
  formulario.set(
    'referencia_arte_0',
    new Blob([
      Buffer.from(
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/pWQAAAAASUVORK5CYII=',
        'base64',
      ),
    ], { type: 'image/png' }),
    'referencia.png',
  );

  const resposta = await fetch(`${endereco}/api/solicitacoes-orcamento`, {
    method: 'POST',
    body: formulario,
    headers: { connection: 'close' },
  });

  assert.equal(resposta.status, 201);
  assert.deepEqual(await resposta.json(), {
    id_solicitacao: 51,
    status: 'pendente',
  });
  assert.ok(chamadas.includes('iniciar'));
  assert.ok(chamadas.includes('confirmar'));
  assert.ok(chamadas.includes('liberar'));
  const insercaoItem = chamadas.find(
    (chamada) => typeof chamada === 'object' && chamada.sql.includes('INSERT INTO itens_orcamento'),
  );
  assert.match(insercaoItem.valores[6], /^uploads\/referencias\/.+\.png$/);
  assert.equal((await readdir(diretorioTemporario)).length, 1);
});

/**
 * Verifica que a API exige telefone do cliente antes de solicitar conexão ao banco.
 * @returns {Promise<void>} Conclui o cenário se um telefone ausente produzir HTTP 400.
 * Requisito: UC-05/RF.05; campo clientes.telefone.
 */
test('POST /api/solicitacoes-orcamento rejeita telefone ausente', async () => {
  const pool = {
    async getConnection() {
      throw new Error('Uma solicitação inválida não deve acessar o banco.');
    },
  };
  await iniciarApi(pool);

  const resposta = await fetch(`${endereco}/api/solicitacoes-orcamento`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      connection: 'close',
    },
    body: JSON.stringify({ cliente: { nome: 'Cliente sem telefone' } }),
  });

  assert.equal(resposta.status, 400);
  assert.match((await resposta.json()).erro, /telefone/);
});

/**
 * Verifica a rejeição de conteúdo que não corresponde a imagem no envio de referência de arte.
 * @returns {Promise<void>} Conclui o cenário se a API responder HTTP 400 e remover o arquivo inválido.
 * Requisito: UC-10/RF.10; arquivo associado a itens_orcamento.referencia_arte.
 */
test('POST /api/solicitacoes-orcamento rejeita arquivo que não é imagem', async () => {
  const pool = {
    async getConnection() {
      throw new Error('Uma imagem inválida não deve persistir orçamento.');
    },
  };
  await iniciarApi(pool);

  const formulario = new FormData();
  formulario.set(
    'dados',
    JSON.stringify({
      cliente: { nome: 'Cliente de teste', telefone: '61999999999' },
      itens: [{ id_produto: 21, quantidade: 1 }],
    }),
  );
  formulario.set(
    'referencia_arte_0',
    new Blob(['conteudo que nao e imagem'], { type: 'image/png' }),
    'referencia.png',
  );

  const resposta = await fetch(`${endereco}/api/solicitacoes-orcamento`, {
    method: 'POST',
    body: formulario,
    headers: { connection: 'close' },
  });

  assert.equal(resposta.status, 400);
  assert.match((await resposta.json()).erro, /conteúdo do anexo/);
  assert.deepEqual(await readdir(diretorioTemporario), []);
});
