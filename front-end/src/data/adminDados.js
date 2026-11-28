// Dados e funções de apoio de TODO o Admin (Dashboard, Produtos, Pedidos e Configurações).
// Quando ligar ao back-end, os dados de exemplo passam a vir da API.

// ============================================================
// GERAL
// ============================================================

// Caminho onde o painel mora no seu site. Se for outro (ex.: "/painel"), mude só aqui.
export const ROTA_BASE = "/admin";

// Dados usados pelo resumo do pedido enviado pelo cliente.
export const NUMERO_WHATSAPP_LOJA = "";
export const formatarMoeda = (valor) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(valor);

// ============================================================
// PRODUTOS (telas: Produtos, Adicionar, Editar)
// ============================================================

export const categorias = [
  "Azulejo de Mesa", "Bloco de Notas", "Bolsa Mochila", "Caneca",
  "Camisas", "Ecobag", "Placa de Mesa",
];

// Produtos da tela "Produtos"
export const produtosExemplo = [
  { id: 1, nome: "Azulejo de Mesa", categoria: "Azulejo de Mesa", descricao: "", tamanhos: "15x15", cores: "Branco" },
  { id: 2, nome: "Bloco de Notas", categoria: "Bloco de Notas", descricao: "", tamanhos: "15x15", cores: "Branco" },
  { id: 3, nome: "Bolsa Mochila", categoria: "Bolsa Mochila", descricao: "", tamanhos: "15x15", cores: "Branco" },
  { id: 4, nome: "Caneca Branca", categoria: "Caneca", descricao: "", tamanhos: "15x15", cores: "Branco" },
  { id: 5, nome: "Camisa Gola Padre", categoria: "Camisas", descricao: "", tamanhos: "15x15", cores: "Branco" },
  { id: 6, nome: "Camisa Gola Polo", categoria: "Camisas", descricao: "", tamanhos: "15x15", cores: "Branco" },
  { id: 7, nome: "Camisa Manga Curta", categoria: "Camisas", descricao: "", tamanhos: "15x15", cores: "Branco" },
  { id: 8, nome: "Camisa Manga Longa", categoria: "Camisas", descricao: "", tamanhos: "15x15", cores: "Branco" },
  { id: 9, nome: "Ecobag", categoria: "Ecobag", descricao: "", tamanhos: "15x15", cores: "Branco" },
  { id: 10, nome: "Placa de Mesa MDF", categoria: "Placa de Mesa", descricao: "", tamanhos: "15x15", cores: "Branco" },
];

// Transforma 4 em "#004"
export const formatarId = (id) => `#${String(id).padStart(3, "0")}`;

// ============================================================
// DASHBOARD
// ============================================================

// "valor" é o tamanho da barra (0 a 100) e "demanda" é Alta, Média ou Baixa
export const categoriasDashboard = [
  { nome: "Azulejo de Mesa", valor: 38, demanda: "Alta" },
  { nome: "Bloco de Notas", valor: 48, demanda: "Média" },
  { nome: "Bolsa Mochila", valor: 45, demanda: "Baixa" },
  { nome: "Caneca", valor: 93, demanda: "Alta" },
  { nome: "Camisas", valor: 64, demanda: "Alta" },
  { nome: "Ecobag", valor: 70, demanda: "Alta" },
  { nome: "Placa de Mesa", valor: 87, demanda: "Alta" },
];

// ============================================================
// PEDIDOS
// ============================================================

// Transforma 7 em "#0007"
export const formatarNumeroPedido = (id) => `#${String(id).padStart(4, "0")}`;

// Itens de exemplo de um pedido
const itensExemplo = [
  { nome: "Caneca Branca", tamanho: "15x15", cor: "Branco", qtd: 1 },
  { nome: "Camisa Gola Polo", tamanho: "15x15", cor: "Branco", qtd: 1 },
  { nome: "Ecobag", tamanho: "15x15", cor: "Branco", qtd: 1 },
];

// Pedidos de exemplo (o mais novo primeiro). "situacao" é "Enviado" ou "Atendido".
export const pedidosExemplo = Array.from({ length: 7 }, (_, i) => {
  const id = 7 - i;
  return {
    id,
    data: "00/00/0000",
    hora: "00:00",
    cliente: "Nome do cliente",
    telefone: "",            // WhatsApp do cliente (só números), se você guardar
    observacao: "",
    situacao: id > 5 ? "Enviado" : "Atendido",
    itens: itensExemplo,
  };
});

// Texto do resumo de um pedido (usado no botão "Copiar resumo")
export function montarTextoPedido(pedido) {
  const linhas = pedido.itens.map(
    (i) => `• ${i.qtd}x ${i.nome}, tamanho ${i.tamanho}, cor ${i.cor}`
  );
  return [
    `Pedido ${formatarNumeroPedido(pedido.id)} – ${pedido.cliente}`,
    ...linhas,
    pedido.observacao ? `Observação: ${pedido.observacao}` : "",
  ].filter(Boolean).join("\n");
}
