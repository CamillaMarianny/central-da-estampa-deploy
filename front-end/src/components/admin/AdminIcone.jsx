// Ícones do Admin. Uso: <AdminIcone nome="editar" />  ou  <AdminIcone nome="imagem" tamanho={36} />
// O traço e a cor vêm da classe .icone (no CSS) e usam a cor do texto ao redor.

const caminhos = {
  estatisticas: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  produtos: <path d="M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8" />,
  pedidos: <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />,
  config: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" /></>,
  sair: <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />,
  lixeira: <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v5M14 11v5" />,
  voltar: <path d="M15 18l-6-6 6-6" />,
  imagem: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="1.5" /><path d="M21 15l-5-5L5 21" /></>,
  carrinho: <path d="M3 4h2l2.4 11h10.2L20 7H6M9 20h.01M17 20h.01" />,
  busca: <><circle cx="11" cy="11" r="7" /><path d="M21 21l-5-5" /></>,
  usuario: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0116 0" /></>,
  enviar: <path d="M21 3L10 14M21 3l-7 18-4-7-7-4z" />,
  whatsapp: <path d="M21 12a8 8 0 01-11.8 7L3 21l2-5.6A8 8 0 1121 12z" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 8h.01M11 12h1v5h1" /></>,
  mais: <path d="M12 5v14M5 12h14" />,
  editar: <path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" />,
  check: <path d="M20 6L9 17l-5-5" />,
};

export default function AdminIcone({ nome, tamanho }) {
  return (
    <svg
      className="icone"
      viewBox="0 0 24 24"
      aria-hidden="true"
      // Só muda o tamanho quando você passa "tamanho"
      style={tamanho ? { width: tamanho, height: tamanho } : undefined}
    >
      {caminhos[nome]}
    </svg>
  );
}
