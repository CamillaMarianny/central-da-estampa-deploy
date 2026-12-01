// Endereço-base da API Django.
const API_URL = (
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api"
).replace(/\/+$/, "");

// Recupera o token salvo no navegador.
function obterToken() {
  return (
    sessionStorage.getItem("token_admin") ||
    localStorage.getItem("token_admin")
  );
}

// Salva o token conforme a opção "Lembrar-me".
export function salvarToken(token, lembrar = false) {
  // Remove versões anteriores para evitar tokens duplicados.
  sessionStorage.removeItem("token_admin");
  localStorage.removeItem("token_admin");

  if (lembrar) {
    localStorage.setItem("token_admin", token);
  } else {
    sessionStorage.setItem("token_admin", token);
  }
}

// Remove o token ao sair do painel.
export function removerToken() {
  sessionStorage.removeItem("token_admin");
  localStorage.removeItem("token_admin");
}

// Monta os cabeçalhos das requisições.
function obterHeaders(incluirJson = true) {
  const headers = {};

  if (incluirJson) {
    headers["Content-Type"] = "application/json";
  }

  const token = obterToken();

  if (token) {
    headers["Authorization"] = `Token ${token}`;
  }

  return headers;
}

// Converte respostas de erro em mensagens compreensíveis.
async function tratarErro(response) {
  const erro = await response.json().catch(() => ({}));

  const mensagem =
    erro.detail ||
    erro.non_field_errors?.[0] ||
    JSON.stringify(erro) ||
    `Erro ${response.status}`;

  throw new Error(mensagem);
}

// Requisições GET.
async function get(endpoint) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "GET",
    headers: obterHeaders(),
  });

  if (!response.ok) {
    await tratarErro(response);
  }

  return response.json();
}

// Requisições POST.
async function post(endpoint, dados) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "POST",
    headers: obterHeaders(),
    body: JSON.stringify(dados),
  });

  if (!response.ok) {
    await tratarErro(response);
  }

  return response.json();
}

// Requisições PATCH (editar). Reaproveita o mesmo padrão do POST.
async function patch(endpoint, dados) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "PATCH",
    headers: obterHeaders(),
    body: JSON.stringify(dados),
  });

  if (!response.ok) {
    await tratarErro(response);
  }

  return response.json();
}

// Requisições DELETE. O Django responde sem corpo (204), então não lê JSON.
async function remover(endpoint) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "DELETE",
    headers: obterHeaders(false),
  });

  if (!response.ok) {
    await tratarErro(response);
  }
}

// Requisições POST com arquivo (foto). Não definimos Content-Type:
// o navegador cria sozinho o formato certo para envio de arquivos.
async function postForm(endpoint, formData) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "POST",
    headers: obterHeaders(false),
    body: formData,
  });

  if (!response.ok) {
    await tratarErro(response);
  }

  return response.json();
}

// Centraliza as chamadas utilizadas pelo frontend.
export const api = {
  // Autenticação.
  login: (usuario, senha) =>
    post("/auth/token/", {
      username: usuario,
      password: senha,
    }),

  verificarAdmin: () => get("/auth/verificar/"),

  // Produtos.
  listarProdutos: () => get("/produtos/"),

  buscarProduto: (id) => get(`/produtos/${id}/`),

  criarProduto: (dados) => post("/produtos/", dados),

  atualizarProduto: (id, dados) => patch(`/produtos/${id}/`, dados),

  excluirProduto: (id) => remover(`/produtos/${id}/`),

  // Fotos de produto.
  enviarImagemProduto: (produtoId, arquivo, textoAlt = "", principal = true) => {
    const dados = new FormData();
    dados.append("produto", produtoId);
    dados.append("arquivo", arquivo);
    dados.append("texto_alternativo", textoAlt);
    dados.append("imagem_principal", String(principal));

    return postForm("/produto-imagens/", dados);
  },

  atualizarImagem: (id, dados) =>
    patch(`/produto-imagens/${id}/`, dados),


  // Categorias.
  listarCategorias: () => get("/categorias/"),

  criarCategoria: (dados) => post("/categorias/", dados),

  atualizarCategoria: (id, dados) =>
    patch(`/categorias/${id}/`, dados),

  excluirCategoria: (id) =>
    remover(`/categorias/${id}/`),

  // Portfólio.
  listarPortfolio: () => get("/portfolio/"),

  // Itens de orçamento.
  listarItens: () => get("/itens-orcamento/"),

  // Pedidos (solicitações de orçamento), usado no painel.
  listarSolicitacoes: () => get("/solicitacoes-orcamento/"),
  atualizarSolicitacao: (id, dados) => patch(`/solicitacoes-orcamento/${id}/`, dados),
  // Solicita ao backend os valores calculados para os itens ainda não enviados.
  calcularResumoPedido: (dados) => post("/solicitacoes-orcamento/resumo/", dados),

  // Dados da loja (contato e mensagem do pedido).
  buscarConfiguracao: () => get("/configuracao/"),
  atualizarConfiguracao: (dados) => patch("/configuracao/", dados),

  // Clientes e solicitações.
  criarCliente: (dados) => post("/clientes/", dados),
  enviarOrcamento: (dados) => post("/solicitacoes-orcamento/", dados),
};