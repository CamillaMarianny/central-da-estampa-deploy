import { useEffect, useRef, useState } from "react";
import Layout from "../../components/admin/AdminLayout";
import AdminConfirmarExclusao from "../../components/admin/AdminConfirmarExclusao";
import { api } from "../../services/api";
import "../../css/pages/admin/adminCategorias.css";


export default function Categorias() {
    const [categorias, setCategorias] = useState([]);
    const [nome, setNome] = useState("");
    const [descricao, setDescricao] = useState("");
    const [editando, setEditando] = useState(null);
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState("");

    // Categoria que o usuário clicou em "Excluir" (abre o popup de confirmação)
    const [categoriaParaExcluir, setCategoriaParaExcluir] = useState(null);

    // Usado para colocar o cursor no campo "Nome" quando o usuário clica em "Editar"
    const nomeRef = useRef(null);

    async function carregarCategorias() {
        try {
            const resposta = await api.listarCategorias();
            setCategorias(resposta.results ?? resposta);
        } catch {
            setErro("Não foi possível carregar as categorias.");
        }
    }

    useEffect(() => {
        let ativo = true;

        api.listarCategorias()
            .then((resposta) => {
                if (ativo) {
                    setCategorias(resposta.results ?? resposta);
                }
            })
            .catch(() => {
                if (ativo) {
                    setErro("Não foi possível carregar as categorias.");
                }
            });

        return () => {
            ativo = false;
        };
    }, []);

    async function salvar(evento) {
        evento.preventDefault();
        setCarregando(true);
        setErro("");

        const dados = {
            nome: nome.trim(),
            descricao: descricao.trim(),
        };

        try {
            if (editando) {
                await api.atualizarCategoria(editando, dados);
            } else {
                await api.criarCategoria(dados);
            }

            setNome("");
            setDescricao("");
            setEditando(null);
            await carregarCategorias();
        } catch (e) {
            setErro(e.message || "Erro ao salvar categoria.");
        } finally {
            setCarregando(false);
        }
    }

    function prepararEdicao(categoria) {
        setEditando(categoria.id);
        setNome(categoria.nome);
        setDescricao(categoria.descricao || "");
        nomeRef.current?.focus();   // leva o cursor para o formulário
    }

    async function alterarAtivo(categoria) {
        setErro("");
        try {
            await api.atualizarCategoria(categoria.id, {
                ativo: !categoria.ativo,
            });
            await carregarCategorias();
        } catch (e) {
            setErro(e.message || "Não foi possível atualizar a categoria.");
        }
    }

    // Clicou em "Confirmar" no popup
    async function confirmarExclusao() {
        const categoria = categoriaParaExcluir;
        setCategoriaParaExcluir(null);   // fecha o popup
        setErro("");

        try {
            await api.excluirCategoria(categoria.id);
            if (editando === categoria.id) cancelarEdicao();   // não deixa o formulário editando algo que sumiu
            await carregarCategorias();
        } catch {
            setErro(
                "Não foi possível excluir. Verifique se existem produtos vinculados a esta categoria."
            );
        }
    }

    function cancelarEdicao() {
        setEditando(null);
        setNome("");
        setDescricao("");
    }

    return (
        <Layout>
            <header className="topo">
                <div>
                    <h1>Categorias</h1>
                    <p>
                        {categorias.length === 1
                            ? "1 categoria cadastrada"
                            : `${categorias.length} categorias cadastradas`}
                    </p>
                </div>
            </header>

            {erro && <div className="alerta" role="alert">{erro}</div>}

            <div className="categorias-area">
                {/* ----- Formulário (fica fixo na tela enquanto a lista rola) ----- */}
                <section className="caixa categorias-area__form" aria-labelledby="t-form-categoria">
                    <div>
                        <h2 id="t-form-categoria">
                            {editando ? "Editar categoria" : "Nova categoria"}
                        </h2>
                        <p className="caixa__ajuda">
                            {editando
                                ? "Altere os dados e salve."
                                : "Dê um nome para agrupar os produtos."}
                        </p>
                    </div>

                    <form className="formulario" onSubmit={salvar}>
                        <div className="campo">
                            <label htmlFor="nomeCategoria">Nome da categoria *</label>
                            <input
                                id="nomeCategoria"
                                ref={nomeRef}
                                type="text"
                                value={nome}
                                onChange={(e) => setNome(e.target.value)}
                                required
                                maxLength={100}
                                placeholder="Ex.: Canecas"
                            />
                        </div>

                        <div className="campo">
                            <label htmlFor="descricaoCategoria">Descrição (opcional)</label>
                            <textarea
                                id="descricaoCategoria"
                                value={descricao}
                                onChange={(e) => setDescricao(e.target.value)}
                                rows={3}
                                placeholder="Ex.: Canecas de porcelana para sublimação"
                            />
                        </div>

                        <div className="formulario__acoes">
                            <button
                                type="submit"
                                className="botao botao--azul"
                                disabled={carregando}
                            >
                                {carregando
                                    ? "Salvando..."
                                    : editando
                                        ? "Salvar alterações"
                                        : "Adicionar categoria"}
                            </button>

                            {editando && (
                                <button
                                    type="button"
                                    className="botao botao--claro"
                                    onClick={cancelarEdicao}
                                >
                                    Cancelar edição
                                </button>
                            )}
                        </div>
                    </form>
                </section>

                {/* ----- Lista ----- */}
                <section className="caixa" aria-labelledby="t-lista-categorias">
                    <h2 id="t-lista-categorias">Categorias cadastradas</h2>

                    {categorias.length === 0 ? (
                        <p className="categorias-vazio">Nenhuma categoria cadastrada ainda.</p>
                    ) : (
                        <ul className="categorias-lista">
                            {categorias.map((categoria) => (
                                <li
                                    key={categoria.id}
                                    className={`categoria ${editando === categoria.id ? "categoria--editando" : ""}`}
                                >
                                    <div className="categoria__info">
                                        <strong className="categoria__nome">{categoria.nome}</strong>
                                        {categoria.descricao && (
                                            <p className="categoria__descricao">{categoria.descricao}</p>
                                        )}
                                    </div>

                                    <div className="categoria__acoes">
                                        {/* Interruptor: liga e desliga a categoria no site */}
                                        <button
                                            type="button"
                                            role="switch"
                                            aria-checked={categoria.ativo}
                                            aria-label={`Categoria ${categoria.nome} ativa`}
                                            className="interruptor"
                                            onClick={() => alterarAtivo(categoria)}
                                        >
                                            <span className="interruptor__trilho" aria-hidden="true" />
                                            {categoria.ativo ? "Ativa" : "Inativa"}
                                        </button>

                                        <button
                                            type="button"
                                            className="botao botao--claro"
                                            onClick={() => prepararEdicao(categoria)}
                                        >
                                            Editar
                                        </button>

                                        <button
                                            type="button"
                                            className="botao botao--perigo"
                                            onClick={() => setCategoriaParaExcluir(categoria)}
                                        >
                                            Excluir
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>

            {/* Popup de confirmação (o mesmo que você usa nas outras telas do Admin) */}
            <AdminConfirmarExclusao
                aberto={categoriaParaExcluir !== null}
                nome={categoriaParaExcluir?.nome}
                texto="A categoria será removida. Se existirem produtos nela, não será possível excluir."
                textoBotao="Excluir categoria"
                aoConfirmar={confirmarExclusao}
                aoCancelar={() => setCategoriaParaExcluir(null)}
            />
        </Layout>
    );
}