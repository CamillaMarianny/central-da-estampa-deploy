import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/admin/AdminLayout";
import Icone from "../../components/admin/AdminIcone";
import { categorias, produtosExemplo, formatarId } from "../../data/adminDados";

export default function Produtos() {
    // Lista de produtos (por enquanto vem dos dados de exemplo; depois, da API)
    const [produtos, setProdutos] = useState(produtosExemplo);

    // Busca e filtro de categoria
    const [busca, setBusca] = useState("");
    const [categoria, setCategoria] = useState("Todas as categorias");

    // Popup de excluir
    const dialogoRef = useRef(null);                 // acesso ao <dialog>
    const [produtoParaExcluir, setProdutoParaExcluir] = useState(null);

    // Só mostra os produtos que combinam com a busca e a categoria
    const produtosVisiveis = produtos.filter((p) => {
        const texto = `${p.nome} ${formatarId(p.id)}`.toLowerCase();
        const combinaBusca = texto.includes(busca.toLowerCase());
        const combinaCategoria = categoria === "Todas as categorias" || p.categoria === categoria;
        return combinaBusca && combinaCategoria;
    });

    // Clicou na lixeira: guarda o produto e abre o popup
    function abrirPopup(produto) {
        setProdutoParaExcluir(produto);
        dialogoRef.current.showModal();
    }

    // O popup fechou: se confirmou, tira o produto da lista
    function aoFecharPopup() {
        if (dialogoRef.current.returnValue === "confirmar" && produtoParaExcluir) {
            // AQUI: chame o seu back-end para excluir de verdade
            setProdutos((lista) => lista.filter((p) => p.id !== produtoParaExcluir.id));
        }
        dialogoRef.current.returnValue = "";
        setProdutoParaExcluir(null);
    }

    return (
        <Layout>
            <header className="topo">
                <div>
                    <h1>Produtos</h1>
                    <p>{produtos.length} produtos cadastrados</p>
                </div>
                <Link className="botao botao--azul" to="/produtos/novo">
                    <Icone nome="mais" /> Adicionar produto
                </Link>
            </header>

            <section className="caixa">
                {/* Busca e filtro */}
                <div className="filtros">
                    <label className="so-leitor" htmlFor="busca">Buscar produto</label>
                    <input
                        id="busca" type="search" placeholder="Buscar por nome ou ID"
                        value={busca} onChange={(e) => setBusca(e.target.value)}
                    />

                    <label className="so-leitor" htmlFor="categoria">Filtrar por categoria</label>
                    <select id="categoria" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
                        <option>Todas as categorias</option>
                        {categorias.map((c) => <option key={c}>{c}</option>)}
                    </select>
                </div>

                <div className="tabela-rolagem">
                    <table style={{ minWidth: 860 }}>
                        <thead>
                            <tr>
                                <th>Produto</th>
                                <th>ID</th>
                                <th>Descrição</th>
                                <th>Tamanhos</th>
                                <th>Cores</th>
                                <th>Categoria</th>
                                <th className="acoes">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {produtosVisiveis.map((p) => (
                                <tr key={p.id}>
                                    <td>
                                        <div className="produto">
                                            {/* Troque este quadrado por: <img className="thumb" src={p.foto} alt={p.nome} /> */}
                                            <div className="thumb" role="img" aria-label="Foto do produto (espaço reservado)">
                                                <Icone nome="imagem" />
                                            </div>
                                            {p.nome}
                                        </div>
                                    </td>
                                    <td className="suave">{formatarId(p.id)}</td>
                                    <td className="suave">{p.descricao || "[Descrição]"}</td>
                                    <td>{p.tamanhos}</td>
                                    <td>{p.cores}</td>
                                    <td><span className="selo selo--neutro">{p.categoria}</span></td>
                                    <td className="acoes">
                                        <Link className="botao-icone" to={`/produtos/${p.id}/editar`} aria-label={`Editar ${p.nome}`}>
                                            <Icone nome="editar" />
                                        </Link>
                                        <button
                                            type="button" className="botao-icone botao-icone--perigo"
                                            aria-label={`Excluir ${p.nome}`}
                                            onClick={() => abrirPopup(p)}
                                        >
                                            <Icone nome="lixeira" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* ===== Popup: confirmar exclusão =====
          <dialog> é o popup nativo do HTML: escurece o fundo, prende o foco e fecha com Esc. */}
            <dialog
                ref={dialogoRef} className="dialogo" onClose={aoFecharPopup}
                aria-labelledby="dialogo-titulo" aria-describedby="dialogo-texto"
            >
                <form method="dialog">
                    <div className="dialogo__icone"><Icone nome="lixeira" tamanho={24} /></div>
                    <h2 id="dialogo-titulo">Excluir "{produtoParaExcluir?.nome}"?</h2>
                    <p id="dialogo-texto">O produto será removido da lista. Esta ação não pode ser desfeita.</p>
                    <div className="dialogo__botoes">
                        <button className="botao botao--claro" value="cancelar" autoFocus>Cancelar</button>
                        <button className="botao botao--excluir" value="confirmar">Excluir produto</button>
                    </div>
                </form>
            </dialog>
        </Layout>
    );
}