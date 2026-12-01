import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/admin/AdminLayout";
import Icone from "../../components/admin/AdminIcone";
import ConfirmarExclusao from "../../components/admin/AdminConfirmarExclusao";
import { ROTA_BASE, formatarId } from "../../data/adminDados";
import { api } from "../../services/api";

// Se o Django usar paginação, a lista vem dentro de "results"
const lista = (d) => d.results ?? d;

export default function Produtos() {
    // Lista de produtos
    const [produtos, setProdutos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    // Busca e filtro de categoria
    const [busca, setBusca] = useState("");
    const [categoria, setCategoria] = useState("Todas as categorias");

    // Produto que está no popup de excluir (null = popup fechado)
    const [produtoParaExcluir, setProdutoParaExcluir] = useState(null);

    // Busca produtos e categorias quando a página abre
    useEffect(() => {
        Promise.all([api.listarProdutos(), api.listarCategorias()])
            .then(([p, c]) => {
                setProdutos(lista(p));
                setCategorias(lista(c));
            })
            .catch(() => setErro("Não foi possível carregar os produtos."))
            .finally(() => setCarregando(false));
    }, []);

    // Só mostra os produtos que combinam com a busca e a categoria
    const produtosVisiveis = produtos.filter((p) => {
        const texto = `${p.nome} ${formatarId(p.id)}`.toLowerCase();
        const combinaBusca = texto.includes(busca.toLowerCase());
        const combinaCategoria = categoria === "Todas as categorias" || p.categoria_nome === categoria;
        return combinaBusca && combinaCategoria;
    });

    // Clicou em "Excluir produto" no popup: exclui no Django e tira da lista
    async function confirmarExclusao() {
        const produto = produtoParaExcluir;
        setProdutoParaExcluir(null); // fecha o popup

        try {
            await api.excluirProduto(produto.id);
            setProdutos((l) => l.filter((p) => p.id !== produto.id));
        } catch {
            alert("Não foi possível excluir o produto. Se ele já está em algum pedido, o Django bloqueia a exclusão.");
        }
    }

    // O Layout fica em volta para a sidebar não sumir
    if (carregando) return <Layout><p>Carregando...</p></Layout>;
    if (erro) return <Layout><p>{erro}</p></Layout>;

    return (
        <Layout>
            <header className="topo">
                <div>
                    <h1>Produtos</h1>
                    <p>{produtos.length} produtos cadastrados</p>
                </div>
                <Link className="botao botao--azul" to={`${ROTA_BASE}/produtos/novo`}>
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
                        {categorias.map((c) => <option key={c.id}>{c.nome}</option>)}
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
                            {produtosVisiveis.map((p) => {
                                // Foto principal (ou a primeira), se o produto tiver
                                const img = p.imagens?.find((i) => i.imagem_principal) || p.imagens?.[0];
                                const foto = img?.arquivo || img?.url_imagem;

                                return (
                                    <tr key={p.id}>
                                        <td>
                                            <div className="produto">
                                                {foto ? (
                                                    <img className="thumb" src={foto} alt={p.nome} />
                                                ) : (
                                                    <div className="thumb" role="img" aria-label="Produto sem foto">
                                                        <Icone nome="imagem" />
                                                    </div>
                                                )}
                                                {p.nome}
                                            </div>
                                        </td>
                                        <td className="suave">{formatarId(p.id)}</td>
                                        <td className="suave">{p.descricao || "[Descrição]"}</td>
                                        {/* No Django, tamanhos e cores são listas */}
                                        <td>{Array.isArray(p.tamanhos) ? p.tamanhos.join(", ") : p.tamanhos}</td>
                                        <td>{Array.isArray(p.cores) ? p.cores.map((c) => c.nome).join(", ") : p.cores}</td>
                                        <td>
                                            <span className="selo selo--neutro">{p.categoria_nome}</span>
                                            {p.destaque && <span className="selo selo--atendido" style={{ marginLeft: 6 }}>Destaque</span>}
                                        </td>
                                        <td className="acoes">
                                            <Link className="botao-icone" to={`${ROTA_BASE}/produtos/${p.id}/editar`} aria-label={`Editar ${p.nome}`}>
                                                <Icone nome="editar" />
                                            </Link>
                                            <button
                                                type="button" className="botao-icone botao-icone--perigo"
                                                aria-label={`Excluir ${p.nome}`}
                                                onClick={() => setProdutoParaExcluir(p)}
                                            >
                                                <Icone nome="lixeira" />
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Popup de confirmação (componente separado) */}
            <ConfirmarExclusao
                aberto={produtoParaExcluir !== null}
                nome={produtoParaExcluir?.nome}
                aoConfirmar={confirmarExclusao}
                aoCancelar={() => setProdutoParaExcluir(null)}
            />
        </Layout>
    );
}