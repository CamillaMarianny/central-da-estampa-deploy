import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icone from "./AdminIcone";                    // mesma pasta (components/admin)
import { ROTA_BASE, formatarId } from "../../data/adminDados";
import { api } from "../../services/api";

// Se o Django usar paginação, a lista vem dentro de "results"
const lista = (d) => d.results ?? d;

// "P, M, G" vira ["P", "M", "G"]
const textoParaLista = (texto) =>
    texto.split(",").map((t) => t.trim()).filter(Boolean);

// Faz o caminho contrário: lista do Django vira texto para o campo
const tamanhosParaTexto = (t) => (Array.isArray(t) ? t.join(", ") : "");
const coresParaTexto = (c) =>
    Array.isArray(c) ? c.map((x) => (typeof x === "string" ? x : x.nome)).join(", ") : "";

// Formulário usado nas duas telas:
//   modo="adicionar" -> campos vazios
//   modo="editar"    -> campos preenchidos com "produto"
export default function AdminProdutosForm({ modo, produto, aoSalvar, aoExcluir, salvando = false }) {
    const editando = modo === "editar";
    const titulo = editando ? "Editar produto" : "Adicionar novo produto";

    // Categorias vêm do Django (para o select)
    const [categorias, setCategorias] = useState(null);
    const [erroCategorias, setErroCategorias] = useState(false);

    useEffect(() => {
        api.listarCategorias()
            .then((c) => setCategorias(lista(c)))
            .catch(() => setErroCategorias(true));
    }, []);

    // Foto atual do produto (principal ou a primeira), só na edição
    const imgAtual = editando
        ? produto.imagens?.find((i) => i.imagem_principal) || produto.imagens?.[0]
        : null;
    const fotoAtual = imgAtual?.arquivo || imgAtual?.url_imagem;

    // Pega os valores digitados, converte para o formato do Django
    // e entrega para a página que usou o formulário
    function enviar(evento) {
        evento.preventDefault(); // não recarrega a página
        const formData = new FormData(evento.currentTarget);

        // Cores antigas do produto: mantém o "hex" das que já existiam
        const coresAntigas = Array.isArray(produto?.cores) ? produto.cores : [];
        const cores = textoParaLista(formData.get("cores")).map((nome) => {
            const antiga = coresAntigas.find(
                (c) => (typeof c === "string" ? c : c.nome)?.toLowerCase() === nome.toLowerCase()
            );
            return antiga ?? { nome, hex: "" };
        });

        // Se nenhuma foto foi escolhida, o campo vem vazio (size 0)
        const foto = formData.get("foto");

        aoSalvar?.({
            nome: formData.get("nome").trim(),
            categoria: Number(formData.get("categoria")), // o Django espera o ID
            descricao: formData.get("descricao"),
            tamanhos: textoParaLista(formData.get("tamanhos")),
            cores,
            destaque: formData.get("destaque") === "on", // checkbox desmarcado não é enviado
            foto: foto && foto.size > 0 ? foto : null,
        });
    }

    if (erroCategorias) return <p>Não foi possível carregar as categorias.</p>;
    if (!categorias) return <p>Carregando...</p>;

    return (
        <>
            <header>
                <Link className="voltar" to={`${ROTA_BASE}/produtos`}>
                    <Icone nome="voltar" /> Voltar para produtos
                </Link>
                <h1 style={{ fontSize: 28 }}>{titulo}</h1>
                <p className="caixa__ajuda">Campos com * são obrigatórios</p>
            </header>

            <form onSubmit={enviar}>
                <div className="form-area">
                    {/* ----- Dados do produto ----- */}
                    <section className="caixa form-area__dados" aria-labelledby="t-info">
                        <h2 id="t-info">Informações</h2>

                        <div className="campo">
                            <label htmlFor="destaque" style={{ display: "flex", gap: 8, alignItems: "center" }}>
                                <input
                                    id="destaque" name="destaque" type="checkbox"
                                    defaultChecked={editando ? Boolean(produto.destaque) : false}
                                />
                                Mostrar em destaque na Home
                            </label>
                            <small>A Home mostra até 4 produtos em destaque.</small>
                        </div>

                        <div className="linha">
                            <div className="campo campo--grande">
                                <label htmlFor="nome">Nome do produto *</label>
                                <input
                                    id="nome" name="nome" type="text" required
                                    placeholder="Ex.: Caneca Branca"
                                    defaultValue={editando ? produto.nome : ""}
                                />
                            </div>
                            <div className="campo">
                                <label htmlFor="id">ID</label>
                                {/* O ID nunca é editável */}
                                <input
                                    id="id" name="id" type="text" readOnly
                                    value={editando ? formatarId(produto.id) : "Gerado automaticamente"}
                                />
                                {editando && <small>O ID não pode ser alterado.</small>}
                            </div>
                        </div>

                        <div className="campo">
                            <label htmlFor="categoria">Categoria *</label>
                            <select
                                id="categoria" name="categoria" required
                                defaultValue={editando ? produto.categoria : ""}
                            >
                                {!editando && (
                                    <option value="" disabled>Selecione uma categoria</option>
                                )}
                                {/* O valor enviado é o ID da categoria */}
                                {categorias.map((c) => (
                                    <option key={c.id} value={c.id}>{c.nome}</option>
                                ))}
                            </select>
                        </div>

                        <div className="campo">
                            <label htmlFor="descricao">Descrição</label>
                            <textarea
                                id="descricao" name="descricao" rows={4}
                                placeholder="Fale sobre material, acabamento e uso do produto"
                                defaultValue={editando ? produto.descricao ?? "" : ""}
                            />
                        </div>

                        <div className="linha">
                            <div className="campo">
                                <label htmlFor="tamanhos">Tamanhos *</label>
                                <input
                                    id="tamanhos" name="tamanhos" type="text" required
                                    placeholder="Ex.: P, M, G"
                                    defaultValue={editando ? tamanhosParaTexto(produto.tamanhos) : ""}
                                />
                                <small>Separe vários tamanhos com vírgula.</small>
                            </div>
                            <div className="campo">
                                <label htmlFor="cores">Cores *</label>
                                <input
                                    id="cores" name="cores" type="text" required
                                    placeholder="Ex.: Branco, Preto"
                                    defaultValue={editando ? coresParaTexto(produto.cores) : ""}
                                />
                                <small>Separe várias cores com vírgula.</small>
                            </div>
                        </div>
                    </section>

                    {/* ----- Foto ----- */}
                    <section className="caixa form-area__foto" aria-labelledby="t-foto">
                        <h2 id="t-foto">Foto</h2>

                        {editando ? (
                            <>
                                {/* Foto atual: se o produto não tiver foto, mostra o espaço reservado */}
                                {fotoAtual ? (
                                    <img
                                        className="foto-atual" src={fotoAtual} alt={produto.nome}
                                        style={{ objectFit: "cover" }}
                                    />
                                ) : (
                                    <div className="foto-atual" role="img" aria-label="Produto sem foto">
                                        <Icone nome="imagem" tamanho={40} />
                                    </div>
                                )}
                                <div className="botoes-foto">
                                    <label className="botao botao--claro">
                                        Trocar foto
                                        <input className="so-leitor" type="file" name="foto" accept="image/png, image/jpeg" />
                                    </label>
                                    <button type="button" className="botao botao--claro" style={{ color: "var(--perigo)" }}>
                                        Remover
                                    </button>
                                </div>
                            </>
                        ) : (
                            // Clicar na área abre o seletor de arquivos
                            <label className="upload">
                                <Icone nome="imagem" tamanho={36} />
                                <span>Arraste a imagem aqui ou clique para escolher</span>
                                <input type="file" name="foto" accept="image/png, image/jpeg" />
                            </label>
                        )}

                        <p className="caixa__ajuda">Formatos JPG ou PNG.</p>
                    </section>
                </div>

                {/* ----- Ações ----- */}
                <div className="rodape-form" style={{ marginTop: 20 }}>
                    {editando ? (
                        <button type="button" className="botao botao--perigo" onClick={aoExcluir}>
                            <Icone nome="lixeira" /> Excluir produto
                        </button>
                    ) : (
                        <span />
                    )}
                    <div className="rodape-form__botoes">
                        <Link className="botao botao--claro" to={`${ROTA_BASE}/produtos`}>Cancelar</Link>
                        <button type="submit" className="botao botao--azul" disabled={salvando}>
                            {salvando ? "Salvando..." : editando ? "Salvar alterações" : "Salvar produto"}
                        </button>
                    </div>
                </div>
            </form>
        </>
    );
}