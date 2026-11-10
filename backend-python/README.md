# Back-End e API REST - Central da Estampa

Este repositório contém o servidor back-end, a modelagem do banco de dados relacional e a API RESTful do sistema **Central da Estampa**, desenvolvidos em Python com Django e Django REST Framework.

---

## 1. Tecnologias e Versões Utilizadas

O ambiente de desenvolvimento foi estruturado e validado com as seguintes bibliotecas e versões:

| Pacote / Tecnologia | Versão | Finalidade |
| :--- | :--- | :--- |
| **Python** | 3.14+ | Linguagem base do servidor |
| **Django** | `6.1.2` | Framework web principal e ORM de banco de dados |
| **Django REST Framework** | `3.18.3` | Construção dos endpoints da API REST e serialização JSON |
| **django-cors-headers** | `4.9.0` | Liberação de segurança (CORS) para comunicação com o Front-End React |
| **Pillow** | `13.0.0` | Processamento, validação e upload de arquivos de imagem |
| **asgiref** | `3.13.0` | Suporte assíncrono do servidor Django |
| **sqlparse** | `0.6.1` | Análise e formatação de comandos SQL |
| **tzdata** | `2026.6` | Base de dados de fusos horários |
| **SQLite** | Nativo | Banco de dados relacional local (`db.sqlite3`) |

---

## 2. Arquitetura e Como o Projeto foi Desenvolvido

O desenvolvimento seguiu a divisão modular padrão do Django, traduzindo o modelo físico (DDL) especificado na documentação do projeto para classes Python:

1. **Isolamento de Ambiente:** Criação de um ambiente virtual (`venv`) na pasta `backend-python` para isolar as dependências do sistema operacional.
2. **Modelagem do Banco de Dados (`website/models.py`):** Mapeamento das 7 entidades principais do sistema utilizando o ORM do Django, garantindo chaves primárias, chaves estrangeiras (`ForeignKey`), regras de exclusão (`CASCADE`, `RESTRICT`, `SET_NULL`) e validações numéricas (`MinValueValidator`):
   * `Categoria`: Grupos de produtos do catálogo.
   * `Produto`: Itens disponíveis para orçamento, vinculados a uma categoria.
   * `ProdutoImagem`: Armazenamento físico de múltiplas imagens por produto (`ImageField` salvo em `media/produtos/`).
   * `Cliente`: Dados de contato dos usuários solicitantes.
   * `SolicitacaoOrcamento`: Registro de pedidos de orçamento vinculados a um cliente, com controle de status.
   * `ItemOrcamento`: Detalhamento dos produtos, quantidades, tamanhos e cores dentro de cada solicitação.
   * `Portfolio`: Vitrine de trabalhos realizados pela empresa.
3. **Serialização de Dados (`website/serializers.py`):** Criação de `ModelSerializers` para converter os registros do banco de dados em objetos JSON. O serializador de `Produto` foi aninhado com `ProdutoImagemSerializer` para entregar a lista de fotos junto aos dados do produto.
4. **Controladores e Rotas (`website/views.py` e `backend/urls.py`):** Implementação de `ModelViewSets` conectados a um `DefaultRouter`, gerando automaticamente todos os métodos HTTP (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) sob o prefixo `/api/`. A rota raiz (`/`) foi configurada com `RedirectView` para direcionar automaticamente para `/api/`.
5. **Gestão de Mídia e Segurança (`backend/settings.py`):** Configuração de `MEDIA_URL` e `MEDIA_ROOT` para servir arquivos enviados durante o desenvolvimento, além da ativação do `CorsMiddleware` para permitir requisições vindas do front-end em React.
6. **Painel Administrativo (`website/admin.py`):** Registro de todas as tabelas no Django Admin com filtros, barras de busca e `TabularInline` para upload direto de imagens dentro do cadastro de produtos.

---

## 3. Endpoints da API Disponíveis

Com o servidor ativo, a API responde nas seguintes rotas:

* **Raiz da API (Navegável):** `http://127.0.0`
* **Painel Administrativo:** `http://127.0.0`
* **Categorias:** `http://127.0.0categorias/`
* **Produtos (com imagens aninhadas):** `http://127.0.0produtos/`
* **Imagens de Produtos:** `http://127.0.0produto-imagens/`
* **Clientes:** `http://127.0.0clientes/`
* **Solicitações de Orçamento:** `http://127.0.0solicitacoes-orcamento/`
* **Itens do Orçamento:** `http://127.0.0itens-orcamento/`
* **Portfólio:** `http://127.0.0portfolio/`

---

## 4. Guia de Replicação (Como rodar este Back-End na sua máquina)

Siga os passos abaixo para executar o servidor localmente após clonar o repositório:

### Passo 1: Acessar a pasta do servidor
Abra o terminal na raiz do projeto e entre na pasta do back-end Python:
```bash
cd backend-python
```

### Passo 2: Criar e ativar o ambiente virtual
* **No Windows (PowerShell):**
  ```powershell
  python -m venv venv
  .\venv\Scripts\activate
  ```
* **No Linux / Mac:**
  ```bash
  python3 -m venv venv
  source venv/bin/activate
  ```

### Passo 3: Instalar as dependências
Com o `(venv)` ativado no terminal, instale todas as bibliotecas listadas no `requirements.txt`:
```bash
python -m pip install -r requirements.txt
```

### Passo 4: Gerar o banco de dados local
Como o arquivo `db.sqlite3` não é versionado no Git, crie as tabelas na sua máquina rodando as migrações:
```bash
python manage.py makemigrations
python manage.py migrate
```

### Passo 5: Criar um usuário administrador (Opcional)
Para acessar o painel `/admin/` e cadastrar produtos ou imagens visualmente:
```bash
python manage.py createsuperuser
```
*(Siga as instruções na tela para definir usuário e senha).*

### Passo 6: Iniciar o servidor
```bash
python manage.py runserver
```
Acesse **`http://127.0.0.1:8000/`** no navegador para visualizar a API em funcionamento.
