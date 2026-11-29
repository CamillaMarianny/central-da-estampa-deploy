import { useEffect, useRef } from "react";
import AdminIcone from "./AdminIcone";   // mesma pasta (components/admin)
import "../../css/components/admin.css";

// Popup "Excluir ...?". Use dentro de uma página do Admin (dentro do <AdminLayout>).
//
// Exemplo de uso:
//   const [produtoParaExcluir, setProdutoParaExcluir] = useState(null);
//
//   <button onClick={() => setProdutoParaExcluir(produto)}>Excluir</button>
//
//   <AdminConfirmarExclusao
//     aberto={produtoParaExcluir !== null}
//     nome={produtoParaExcluir?.nome}
//     aoConfirmar={() => { /* exclua no back-end */ setProdutoParaExcluir(null); }}
//     aoCancelar={() => setProdutoParaExcluir(null)}
//   />
export default function AdminConfirmarExclusao({
  aberto,
  nome,
  titulo,            // opcional: troca o título inteiro
  texto = "O produto será removido da lista. Esta ação não pode ser desfeita.",
  textoBotao = "Excluir produto",
  aoConfirmar,
  aoCancelar,
}) {
  const dialogoRef = useRef(null);

  // Abre e fecha o <dialog> de acordo com a propriedade "aberto"
  useEffect(() => {
    const dialogo = dialogoRef.current;
    if (aberto && !dialogo.open) dialogo.showModal(); // showModal escurece o fundo e prende o foco
    if (!aberto && dialogo.open) dialogo.close();
  }, [aberto]);

  return (
    <dialog
      ref={dialogoRef}
      className="dialogo"
      aria-labelledby="dialogo-titulo"
      aria-describedby="dialogo-texto"
      // Esc fecha o popup: avisa a página para guardar que ele foi cancelado
      onClose={() => { if (aberto) aoCancelar?.(); }}
    >
      <div className="dialogo__icone"><AdminIcone nome="lixeira" tamanho={24} /></div>
      <h2 id="dialogo-titulo">{titulo ?? `Excluir "${nome ?? ""}"?`}</h2>
      <p id="dialogo-texto">{texto}</p>

      <div className="dialogo__botoes">
        <button type="button" className="botao botao--claro" autoFocus onClick={aoCancelar}>
          Cancelar
        </button>
        <button type="button" className="botao botao--excluir" onClick={aoConfirmar}>
          {textoBotao}
        </button>
      </div>
    </dialog>
  );
}