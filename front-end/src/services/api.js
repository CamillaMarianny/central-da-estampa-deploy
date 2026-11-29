// Endereço-base da API Django definido no arquivo .env.
const API_URL = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api").replace(/\/+$/, "");
console.log("URL BASE DA API:", API_URL);
console.log("URL DE PRODUTOS:", `${API_URL}/produtos/`);
console.log("URL DE CATEGORIAS:", `${API_URL}/categorias/`);
console.log("URL DE PORTFOLIO:", `${API_URL}/portfolio/`);
console.log("URL DE ITENS:", `${API_URL}/itens/`);

// Função para realizar requisições GET.
async function get(endpoint) {
  const response = await fetch(`${API_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(`Erro na requisição: ${response.status}`);
  }

  return response.json();
}

// Função para realizar requisições POST.
async function post(endpoint, dados) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dados),
  });

  if (!response.ok) {
    const erro = await response.json().catch(() => ({}));
    throw new Error(JSON.stringify(erro) || `Erro ${response.status}`);
  }

  return response.json();
}

// Centraliza as chamadas utilizadas pelo frontend.
export const api = {
  listarProdutos: () => get("/produtos/"),
  listarCategorias: () => get("/categorias/"),
  listarPortfolio: () => get("/portfolio/"),
  listarItens: () => get("/itens/"),
  criarCliente: (dados) => post("/clientes/", dados),
  enviarOrcamento: (dados) => post("/solicitacoes-orcamento/", dados),
};
