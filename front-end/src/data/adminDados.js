// Funções e configurações de apoio do Admin.

// Caminho onde o painel mora no seu site.
export const ROTA_BASE = "/admin";

export const formatarMoeda = (valor) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(valor);

// Transforma 4 em "#004"
export const formatarId = (id) => `#${String(id).padStart(3, "0")}`;

// Transforma 7 em "#0007"
export const formatarNumeroPedido = (id) => `#${String(id).padStart(4, "0")}`;

// Texto do resumo de um pedido (botão "Copiar resumo")
export function montarTextoPedido(pedido) {
  const linhas = pedido.itens.map(
    (i) => `• ${i.quantidade}x ${i.nome}, tamanho ${i.tamanho}, cor ${i.cor}`
  );
  return [
    `Pedido ${formatarNumeroPedido(pedido.id)} – ${pedido.cliente}`,
    ...linhas,
    pedido.observacao ? `Observação: ${pedido.observacao}` : "",
  ].filter(Boolean).join("\n");
}