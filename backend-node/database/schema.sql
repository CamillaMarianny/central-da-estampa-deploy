-- Cria o banco e somente as sete tabelas do modelo físico documentado no relatório.
CREATE DATABASE IF NOT EXISTS central_da_estampa
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE central_da_estampa;

-- Tabela categorias: RF.01 organiza os produtos apresentados no catálogo.
CREATE TABLE IF NOT EXISTS categorias (
  id_categoria INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL UNIQUE,
  descricao TEXT,
  ativo BOOLEAN NOT NULL DEFAULT TRUE,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  atualizado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Tabela produtos: RF.01, RF.02, RF.04 e RF.08 descrevem e filtram o catálogo.
CREATE TABLE IF NOT EXISTS produtos (
  id_produto INT AUTO_INCREMENT PRIMARY KEY,
  id_categoria INT NOT NULL,
  nome VARCHAR(150) NOT NULL,
  descricao TEXT,
  tipo_tecido VARCHAR(100),
  cores_disponiveis VARCHAR(255),
  tamanhos_disponiveis VARCHAR(255),
  quantidade_minima INT NOT NULL DEFAULT 1,
  ativo BOOLEAN NOT NULL DEFAULT TRUE,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  atualizado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_produto_categoria
    FOREIGN KEY (id_categoria)
    REFERENCES categorias(id_categoria)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,
  CONSTRAINT chk_quantidade_minima CHECK (quantidade_minima >= 1)
) ENGINE=InnoDB;

-- Tabela produto_imagens: RF.01, RF.02 e RF.06 exibem imagens do catálogo.
CREATE TABLE IF NOT EXISTS produto_imagens (
  id_imagem INT AUTO_INCREMENT PRIMARY KEY,
  id_produto INT NOT NULL,
  url_imagem VARCHAR(255) NOT NULL,
  texto_alternativo VARCHAR(150),
  imagem_principal BOOLEAN NOT NULL DEFAULT FALSE,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_imagem_produto
    FOREIGN KEY (id_produto)
    REFERENCES produtos(id_produto)
    ON UPDATE CASCADE
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- Tabela clientes: RF.05 registra os dados necessários para contato do orçamento.
CREATE TABLE IF NOT EXISTS clientes (
  id_cliente INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  telefone VARCHAR(20) NOT NULL,
  email VARCHAR(150),
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Tabela solicitacoes_orcamento: UC-05 registra a solicitação com status inicial pendente.
CREATE TABLE IF NOT EXISTS solicitacoes_orcamento (
  id_solicitacao INT AUTO_INCREMENT PRIMARY KEY,
  id_cliente INT NOT NULL,
  data_solicitacao DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status ENUM('pendente', 'em_atendimento', 'finalizada', 'cancelada')
    NOT NULL DEFAULT 'pendente',
  observacoes TEXT,
  CONSTRAINT fk_solicitacao_cliente
    FOREIGN KEY (id_cliente)
    REFERENCES clientes(id_cliente)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
) ENGINE=InnoDB;

-- Tabela itens_orcamento: UC-05 e UC-10 registram produtos e referências de arte.
CREATE TABLE IF NOT EXISTS itens_orcamento (
  id_item INT AUTO_INCREMENT PRIMARY KEY,
  id_solicitacao INT NOT NULL,
  id_produto INT NOT NULL,
  quantidade INT NOT NULL,
  tamanho VARCHAR(50),
  cor VARCHAR(50),
  observacoes_personalizacao TEXT,
  referencia_arte VARCHAR(255),
  CONSTRAINT fk_item_solicitacao
    FOREIGN KEY (id_solicitacao)
    REFERENCES solicitacoes_orcamento(id_solicitacao)
    ON UPDATE CASCADE
    ON DELETE CASCADE,
  CONSTRAINT fk_item_produto
    FOREIGN KEY (id_produto)
    REFERENCES produtos(id_produto)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,
  CONSTRAINT chk_quantidade_item CHECK (quantidade >= 1)
) ENGINE=InnoDB;

-- Tabela portfolio: RF.06 apresenta os trabalhos concluídos pela empresa.
CREATE TABLE IF NOT EXISTS portfolio (
  id_portfolio INT AUTO_INCREMENT PRIMARY KEY,
  id_produto INT,
  titulo VARCHAR(150) NOT NULL,
  descricao TEXT,
  url_imagem VARCHAR(255) NOT NULL,
  data_publicacao DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  ativo BOOLEAN NOT NULL DEFAULT TRUE,
  CONSTRAINT fk_portfolio_produto
    FOREIGN KEY (id_produto)
    REFERENCES produtos(id_produto)
    ON UPDATE CASCADE
    ON DELETE SET NULL
) ENGINE=InnoDB;
