# API Back-End — Central da Estampa

API REST em Node.js, Express e MySQL, organizada a partir das tabelas físicas e dos casos de uso encontrados no relatório do Projeto Integrador.

## Escopo implementado

| Superfície da API | Requisito documentado | Tabelas utilizadas |
|---|---|---|
| `GET /api/categorias` | UC-01 / RF.01 | `categorias` |
| `GET /api/produtos` | UC-01 e UC-08 / RF.01 e RF.08 | `produtos`, `categorias`, `produto_imagens` |
| `GET /api/produtos/:id` | UC-02 e UC-04 / RF.02 e RF.04 | `produtos`, `categorias`, `produto_imagens` |
| `GET /api/whatsapp?id_produto=` | UC-03 / RF.03 | `produtos`, quando o parâmetro é informado |
| `POST /api/solicitacoes-orcamento` | UC-05 e UC-10 / RF.05 e RF.10 | `clientes`, `solicitacoes_orcamento`, `itens_orcamento`, `produtos` |
| `GET /api/portfolio` | UC-06 / RF.06 | `portfolio`, `produtos` |

O relatório disponível descreve UC-01 a UC-10, não UC-11. Não foi criada uma funcionalidade para esse caso ausente. UC-07 (depoimentos) e UC-09 (FAQ) também não possuem tabelas entre as sete autorizadas, por isso não há endpoints ou entidades inventados para eles.

O UC-03 é atendido com o número comercial já presente no front-end do repositório. O endpoint responde com redirecionamento HTTP para o WhatsApp e aceita a ausência do produto para gerar a mensagem genérica prevista no fluxo alternativo.

## Estrutura

```text
backend-node/
├── database/
│   └── schema.sql
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   └── server.js
├── tests/
├── .env.example
├── .gitignore
└── package.json
```

## Pré-requisitos e execução no VS Code

1. Instale Node.js 20 ou superior e MySQL 8.
2. No terminal do VS Code, abra esta pasta `backend-node`.
3. Crie o banco e as tabelas executando `database/schema.sql` no MySQL. Se o banco já foi criado a partir do relatório, não execute o script novamente.
4. Copie `.env.example` para `.env` e preencha as credenciais do banco.
5. Execute `npm install`.
6. Inicie em desenvolvimento com `npm run dev`, ou normalmente com `npm start`.
7. A API fica disponível em `http://localhost:3001/api`.
8. Execute os testes com `npm test`.

O script SQL reproduz somente as sete tabelas do modelo físico do relatório. Ele não cria tabelas auxiliares.

## Contratos principais

### Consultar catálogo

`GET /api/produtos?categoria_id=1&tipo_tecido=algodao&busca=camiseta`

Todos os filtros são opcionais. A resposta contém os campos físicos do produto, o nome da categoria e suas imagens. Produtos e categorias inativos não são exibidos.

`GET /api/produtos/:id` retorna os detalhes e variações armazenadas (`cores_disponiveis` e `tamanhos_disponiveis`), além das imagens do produto.

### Gerar contato WhatsApp

`GET /api/whatsapp?id_produto=1` redireciona para o WhatsApp com mensagem pré-preenchida sobre o produto. `GET /api/whatsapp` usa a mensagem genérica do UC-03.

### Solicitar orçamento

`POST /api/solicitacoes-orcamento` aceita JSON:

```json
{
  "cliente": {
    "nome": "Nome do cliente",
    "telefone": "61999999999",
    "email": "cliente@example.com"
  },
  "observacoes": "Informação geral da solicitação",
  "itens": [
    {
      "id_produto": 1,
      "quantidade": 10,
      "tamanho": "M",
      "cor": "Azul",
      "observacoes_personalizacao": "Descrição da personalização",
      "referencia_arte": "https://exemplo.com/referencia.png"
    }
  ]
}
```

Nome e telefone são obrigatórios por serem campos obrigatórios de `clientes`. `email`, `observacoes` e `itens` são opcionais; quando um item for enviado, produto e quantidade são obrigatórios. As solicitações e seus itens são persistidos em uma única transação.

Para anexar arquivos no UC-10, envie `multipart/form-data` com:

- `dados`: o mesmo JSON acima, serializado como texto;
- `referencia_arte_0`, `referencia_arte_1` etc.: imagens associadas ao item no índice correspondente do vetor `itens` (índice começando em zero).

São aceitos JPEG, PNG e WebP, verificados pelo conteúdo real do arquivo. O limite padrão escolhido para validação é 5 MiB por arquivo e 10 arquivos por solicitação. Os arquivos ficam em `uploads/referencias/` e o caminho relativo é salvo em `itens_orcamento.referencia_arte`; a API não publica esses anexos como arquivos estáticos. Não envie, no mesmo item, arquivo e URL em `referencia_arte`.

### Consultar portfólio

`GET /api/portfolio` retorna somente registros ativos, com os dados do produto relacionado quando houver.

## Comentários e configurações

Os arquivos-fonte JavaScript documentam em português os controllers, modelos, rotas e regras implementadas, vinculando-os aos RFs e às tabelas. `package.json` e `.env.example` não admitem comentários JavaScript; suas configurações estão explicadas neste README e pelos nomes em português.
