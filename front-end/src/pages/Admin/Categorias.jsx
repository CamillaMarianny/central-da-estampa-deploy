
import { useEffect, useState } from "react";
import Layout from "../../components/admin/AdminLayout";
import { api } from "../../services/api";


export default function Categorias() {
    const [categorias, setCategorias] = useState([]);
    const [nome, setNome] = useState("");
    const [descricao, setDescricao] = useState("");
    const [editando, setEditando] = useState(null);
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState("");

    async function carregarCategorias() {
        try {
            const resposta = await api.listarCategorias();
            setCategorias(resposta.results ?? resposta);
        } catch {
            setErro("Não foi possível carregar as categorias.");
        }
    }

    useEffect(() => {
        carregarCategorias();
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
    }

    async function alterarAtivo(categoria) {
        try {
            await api.atualizarCategoria(categoria.id, {
                ativo: !categoria.ativo,
            });
            await carregarCategorias();
        } catch (e) {
            setErro(e.message || "Não foi possível atualizar a categoria.");
        }
    }

    async function excluir(categoria) {
        if (!window.confirm(`Excluir a categoria "${categoria.nome}"?`)) {
            return;
        }

        try {
            await api.excluirCategoria(categoria.id);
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
            <div className="caixa">
                <h1>Gerenciar categorias</h1>

                {erro && <p role="alert">{erro}</p>}

                <form onSubmit={salvar}>
                    <div className="campo">
                        <label htmlFor="nomeCategoria">
                            Nome da categoria *
                        </label>
                        <input
                            id="nomeCategoria"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            required
                            maxLength={100}
                            placeholder="Ex.: Canecas"
                        />
                    </div>

                    <div className="campo">
                        <label htmlFor="descricaoCategoria">
                            Descrição
                        </label>
                        <textarea
                            id="descricaoCategoria"
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                            rows={3}
                        />
                    </div>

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
                </form>
            </div>

            <div className="caixa" style={{ marginTop: 20 }}>
                <h2>Categorias cadastradas</h2>

                {categorias.map((categoria) => (
                    <div
                        key={categoria.id}
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: 12,
                            padding: 15,
                            borderBottom: "1px solid #ddd",
                            flexWrap: "wrap",
                        }}
                    >
                        <div>
                            <strong>{categoria.nome}</strong>
                            <p>{categoria.descricao}</p>
                            <small>
                                {categoria.ativo ? "Ativa" : "Inativa"}
                            </small>
                        </div>

                        <div style={{ display: "flex", gap: 8 }}>
                            <button
                                className="botao botao--claro"
                                onClick={() => prepararEdicao(categoria)}
                            >
                                Editar
                            </button>

                            <button
                                className="botao botao--claro"
                                onClick={() => alterarAtivo(categoria)}
                            >
                                {categoria.ativo ? "Desativar" : "Ativar"}
                            </button>

                            <button
                                className="botao botao--perigo"
                                onClick={() => excluir(categoria)}
                            >
                                Excluir
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </Layout>
    );
}
