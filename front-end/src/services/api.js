const API_URL = import.meta.env.VITE_API_URL || "`${import.meta.env.VITE_API_URL}/produtos/`";

async function get(endpoint) {
  const response = await fetch(`${API_URL}${endpoint}`);
  if (!response.ok) {
    throw new Error(`Erro na requisição: ${response.status}`);
  }
  return response.json();
}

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

export const api = {
  listarProdutos: () => get("/produtos/"),
  listarCategorias: () => get("/categorias/"),
  listarPortfolio: () => get("/portfolio/"),
  listarItens: () => get("/itens/"),
  criarCliente: (dados) => post("/clientes/", dados),
  enviarOrcamento: (dados) => post("/solicitacoes-orcamento/", dados),
};
