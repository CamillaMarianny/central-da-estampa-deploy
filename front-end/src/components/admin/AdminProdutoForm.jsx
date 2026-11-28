import { Link } from "react-router-dom";
import Icone from "./AdminIcone";                    // mesma pasta (components/admin)
import { categorias, formatarId } from "../../data/adminDados";

// Formulário usado nas duas telas:
//   modo="adicionar" -> campos vazios
//   modo="editar"    -> campos preenchidos com "produto"
export default function AdminProdutosForm({ modo, produto, aoSalvar, aoExcluir }) {
    const editando = modo === "editar";
    const titulo = editando ? "Editar produto" : "Adicionar novo produto";

    // Pega os valores digitados e entrega para a página que usou o formulário
    function enviar(evento) {
        evento.preventDefault(); // não recarrega a página
        const dados = Object.fromEntries(new FormData(evento.currentTarget));
        aoSalvar?.(dados);
    }

    return (
        <>
            <header>
                <Link className="voltar" to="/produtos">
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
                                {categorias.map((c) => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>

                        <div className="campo">
                            <label htmlFor="descricao">Descrição</label>
                            <textarea
                                id="descricao" name="descricao" rows={4}
                                placeholder="Fale sobre material, acabamento e uso do produto"
                                defaultValue={editando ? produto.descricao : ""}
                            />
                        </div>

                        <div className="linha">
                            <div className="campo">
                                <label htmlFor="tamanhos">Tamanhos *</label>
                                <input
                                    id="tamanhos" name="tamanhos" type="text" required
                                    placeholder="Ex.: 15x15"
                                    defaultValue={editando ? produto.tamanhos : ""}
                                />
                                <small>Separe vários tamanhos com vírgula.</small>
                            </div>
                            <div className="campo">
                                <label htmlFor="cores">Cores *</label>
                                <input
                                    id="cores" name="cores" type="text" required
                                    placeholder="Ex.: Branco"
                                    defaultValue={editando ? produto.cores : ""}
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
                                {/* Foto atual: troque este bloco por <img src={produto.foto} alt={produto.nome} /> */}
                                <div className="foto-atual" role="img" aria-label="Foto atual do produto (espaço reservado)">
                                    <Icone nome="imagem" tamanho={40} />
                                </div>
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
                        <Link className="botao botao--claro" to="/produtos">Cancelar</Link>
                        <button type="submit" className="botao botao--azul">
                            {editando ? "Salvar alterações" : "Salvar produto"}
                        </button>
                    </div>
                </div>
            </form>
        </>
    );
}