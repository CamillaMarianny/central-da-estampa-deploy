import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Icone from "./AdminIcone";
import { ROTA_BASE, formatarId } from "../../data/adminDados";
import { api } from "../../services/api";

// Opções fixas de modelo exibidas quando o produto é do tipo "camisa"
const MODELOS_CAMISA = ["Camisa Regular", "Camisa Babylook"];

// Se o Django usar paginação, a lista vem dentro de "results"
const lista = (d) => d.results ?? d;

// "P, M, G" vira ["P", "M", "G"]
const textoParaLista = (texto = "") =>
    texto.split(",").map((t) => t.trim()).filter(Boolean);

// Faz o caminho contrário: lista do Django vira texto para o campo
const tamanhosParaTexto = (t) => (Array.isArray(t) ? t.join(", ") : "");
const coresParaTexto = (c) =>
    Array.isArray(c)
        ? c.map((x) => (typeof x === "string" ? x : x.nome)).join(", ")
        : "";

// Normaliza os materiais vindos do Django para o formato { nome, descricao }
const normalizarMateriais = (materiais) => {
    if (!Array.isArray(materiais)) return [];
    return materiais.map((m) =>
        typeof m === "string"
            ? { nome: m, descricao: "" }
            : { nome: m.nome || "", descricao: m.descricao || "" }
    );
};

// Monta a URL completa da imagem caso o Django retorne caminho relativo
const resolverImagem = (imagem) => {
    const caminho = imagem?.arquivo || imagem?.url_imagem;
    if (!caminho) return "";
    if (/^(https?:\/\/|data:|blob:)/i.test(caminho)) return caminho;

    const apiUrl = (
        import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api"
    ).replace(/\/+$/, "");
    const origem = apiUrl.replace(/\/api\/?$/, "");
    return `${origem}/${String(caminho).replace(/^\/+/, "")}`;
};

// Formulário usado nas duas telas:
//   modo="adicionar" -> campos vazios
//   modo="editar"    -> campos preenchidos com "produto"
export default function AdminProdutosForm({
    modo,
    produto,
    aoSalvar,
    aoExcluir,
    salvando = false,
}) {
    const editando = modo === "editar";
    const titulo = editando ? "Editar produto" : "Adicionar novo produto";

    // Categorias vêm do Django (para o select)
    const [categorias, setCategorias] = useState(null);
    const [erroCategorias, setErroCategorias] = useState(false);

    // Controla o tipo para exibir os checkboxes de modelo apenas em camisas
    const [tipo, setTipo] = useState(editando ? produto?.tipo || "brinde" : "brinde");

    // Modelos marcados nos checkboxes (ex.: ["Camisa Regular", "Camisa Babylook"])
    const [modelos, setModelos] = useState(() =>
        editando && Array.isArray(produto?.modelos) ? produto.modelos : []
    );

    // Lista dinâmica de materiais ({ nome, descricao })
    const [materiais, setMateriais] = useState(() =>
        editando ? normalizarMateriais(produto?.materiais) : []
    );

    // Controle de múltiplas imagens e seleção da foto principal
    const [fotosNovas, setFotosNovas] = useState([]);
    const [principalExistente, setPrincipalExistente] = useState(
        produto?.imagens?.find((imagem) => imagem.imagem_principal)?.id ?? null
    );
    const [principalNova, setPrincipalNova] = useState(0);

    const imagensExistentes = produto?.imagens ?? [];

    useEffect(() => {
        api.listarCategorias()
            .then((c) => setCategorias(lista(c)))
            .catch(() => setErroCategorias(true));
    }, []);

    // Gera URLs temporárias para pré-visualização das novas fotos selecionadas
    const previewsNovas = useMemo(
        () =>
            fotosNovas.map((arquivo) => ({
                arquivo,
                url: URL.createObjectURL(arquivo),
            })),
        [fotosNovas]
    );

    // Libera memória das pré-visualizações quando a lista mudar ou desmontar
    useEffect(() => {
        return () => {
            previewsNovas.forEach((foto) => URL.revokeObjectURL(foto.url));
        };
    }, [previewsNovas]);

    // Marca ou desmarca um modelo de camisa
    function alternarModelo(nomeModelo) {
        setModelos((atual) =>
            atual.includes(nomeModelo)
                ? atual.filter((m) => m !== nomeModelo)
                : [...atual, nomeModelo]
        );
    }

    // Funções auxiliares da lista de materiais
    function adicionarMaterial() {
        setMateriais((atual) => [...atual, { nome: "", descricao: "" }]);
    }

    function atualizarMaterial(indice, campo, valor) {
        setMateriais((atual) =>
            atual.map((item, i) =>
                i === indice ? { ...item, [campo]: valor } : item
            )
        );
    }

    function removerMaterial(indice) {
        setMateriais((atual) => atual.filter((_, i) => i !== indice));
    }

    function selecionarFotos(evento) {
        const arquivos = Array.from(evento.target.files || []);
        setFotosNovas(arquivos);
        setPrincipalNova(0);

        // Ao escolher fotos novas, a seleção principal passa a ser
        // controlada entre as novas imagens, salvo escolha posterior.
        if (arquivos.length > 0) {
            setPrincipalExistente(null);
        }
    }

    // Pega os valores digitados, converte para o formato do Django
    // e entrega para a página que usou o formulário
    function enviar(evento) {
        evento.preventDefault();
        const formData = new FormData(evento.currentTarget);

        // Cores antigas do produto: mantém o "hex" das que já existiam
        const coresAntigas = Array.isArray(produto?.cores) ? produto.cores : [];
        const cores = textoParaLista(formData.get("cores")).map((nome) => {
            const antiga = coresAntigas.find(
                (c) =>
                    (typeof c === "string" ? c : c.nome)?.toLowerCase() ===
                    nome.toLowerCase()
            );
            return antiga ?? { nome, hex: "" };
        });

        // Remove linhas de material deixadas em branco
        const materiaisLimpos = materiais
            .map((m) => ({
                nome: m.nome.trim(),
                descricao: m.descricao.trim(),
            }))
            .filter((m) => m.nome !== "");

        const numero = (campo) => {
            const valor = formData.get(campo);
            return valor === "" || valor === null ? null : Number(valor);
        };

        aoSalvar?.({
            nome: (formData.get("nome") || "").trim(),
            categoria: Number(formData.get("categoria")), // o Django espera o ID
            tipo,
            modelos: tipo === "camisa" ? modelos : [],
            materiais: materiaisLimpos,
            subtitulo: formData.get("subtitulo"),
            descricao: formData.get("descricao"),
            tecnica: formData.get("tecnica"),
            area_impressao: formData.get("area_impressao"),
            tamanhos: textoParaLista(formData.get("tamanhos")),
            cores,
            quantidade_inicial: numero("quantidade_inicial") ?? 1,
            quantidade_minima: numero("quantidade_minima") ?? 1,
            preco_varejo: numero("preco_varejo"),
            preco_atacado: numero("preco_atacado"),
            quantidade_atacado: numero("quantidade_atacado"),
            acrescimo_especial: numero("acrescimo_especial"),
            destaque: formData.get("destaque") === "on",
            fotos: fotosNovas,
            // Se principalExistente tiver valor, mantém/seleciona uma foto antiga.
            // Caso contrário, fotoPrincipalNova indica qual arquivo novo será principal.
            imagemPrincipalId: principalExistente,
            fotoPrincipalNova: principalExistente ? null : principalNova,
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
                    <section
                        className="caixa form-area__dados"
                        aria-labelledby="t-info"
                    >
                        <h2 id="t-info">Informações do produto</h2>

                        <div className="campo">
                            <label
                                htmlFor="destaque"
                                style={{
                                    display: "flex",
                                    gap: 8,
                                    alignItems: "center",
                                }}
                            >
                                <input
                                    id="destaque"
                                    name="destaque"
                                    type="checkbox"
                                    defaultChecked={
                                        editando ? Boolean(produto.destaque) : false
                                    }
                                />
                                Mostrar em destaque na Home
                            </label>
                            <small>
                                A Home mostra até 4 produtos em destaque.
                            </small>
                        </div>

                        <div className="linha">
                            <div className="campo campo--grande">
                                <label htmlFor="nome">Nome do produto *</label>
                                <input
                                    id="nome"
                                    name="nome"
                                    type="text"
                                    required
                                    placeholder="Ex.: Camiseta Personalizada"
                                    defaultValue={editando ? produto.nome : ""}
                                />
                            </div>

                            <div className="campo">
                                <label htmlFor="id">ID</label>
                                {/* O ID nunca é editável */}
                                <input
                                    id="id"
                                    name="id"
                                    type="text"
                                    readOnly
                                    value={
                                        editando
                                            ? formatarId(produto.id)
                                            : "Gerado automaticamente"
                                    }
                                />
                                {editando && (
                                    <small>O ID não pode ser alterado.</small>
                                )}
                            </div>
                        </div>

                        <div className="linha">
                            <div className="campo">
                                <label htmlFor="tipo">Tipo de produto *</label>
                                <select
                                    id="tipo"
                                    name="tipo"
                                    required
                                    value={tipo}
                                    onChange={(e) => setTipo(e.target.value)}
                                >
                                    <option value="brinde">Brinde</option>
                                    <option value="camisa">Camisa</option>
                                </select>
                            </div>

                            <div className="campo">
                                <label htmlFor="categoria">Categoria *</label>
                                <select
                                    id="categoria"
                                    name="categoria"
                                    required
                                    defaultValue={editando ? produto.categoria : ""}
                                >
                                    <option value="" disabled>
                                        Selecione uma categoria
                                    </option>
                                    {categorias.map((c) => (
                                        <option key={c.id} value={c.id}>
                                            {c.nome}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Checkboxes de modelo: aparecem apenas quando o produto é Camisa */}
                        {tipo === "camisa" && (
                            <div className="campo">
                                <label>Modelos disponíveis</label>
                                <div
                                    style={{
                                        display: "flex",
                                        flexWrap: "wrap",
                                        gap: 16,
                                        marginTop: 4,
                                    }}
                                >
                                    {MODELOS_CAMISA.map((nomeModelo) => (
                                        <label
                                            key={nomeModelo}
                                            style={{
                                                display: "flex",
                                                gap: 8,
                                                alignItems: "center",
                                                fontWeight: 400,
                                                cursor: "pointer",
                                            }}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={modelos.includes(nomeModelo)}
                                                onChange={() =>
                                                    alternarModelo(nomeModelo)
                                                }
                                            />
                                            {nomeModelo}
                                        </label>
                                    ))}
                                </div>
                                <small>
                                    Se nenhum modelo for marcado, a seleção de
                                    modelo não aparece na página do produto.
                                </small>
                            </div>
                        )}

                        <div className="campo">
                            <label htmlFor="subtitulo">Subtítulo</label>
                            <input
                                id="subtitulo"
                                name="subtitulo"
                                type="text"
                                placeholder="Uma breve chamada do produto"
                                defaultValue={editando ? produto.subtitulo ?? "" : ""}
                            />
                        </div>

                        <div className="campo">
                            <label htmlFor="descricao">Descrição</label>
                            <textarea
                                id="descricao"
                                name="descricao"
                                rows={4}
                                placeholder="Fale sobre o material, acabamento e uso do produto"
                                defaultValue={editando ? produto.descricao ?? "" : ""}
                            />
                        </div>

                        <div className="campo">
                            <label htmlFor="tecnica">Técnica de confecção</label>
                            <input
                                id="tecnica"
                                name="tecnica"
                                type="text"
                                placeholder="Ex.: Sublimação, silk screen..."
                                defaultValue={editando ? produto.tecnica ?? "" : ""}
                            />
                        </div>

                        <div className="campo">
                            <label htmlFor="area_impressao">Área de impressão</label>
                            <input
                                id="area_impressao"
                                name="area_impressao"
                                type="text"
                                placeholder="Ex.: Frente, costas ou área total"
                                defaultValue={
                                    editando ? produto.area_impressao ?? "" : ""
                                }
                            />
                        </div>

                        <div className="linha">
                            <div className="campo">
                                <label htmlFor="tamanhos">Tamanhos *</label>
                                <input
                                    id="tamanhos"
                                    name="tamanhos"
                                    type="text"
                                    required
                                    placeholder="Ex.: P, M, G, GG"
                                    defaultValue={
                                        editando
                                            ? tamanhosParaTexto(produto.tamanhos)
                                            : ""
                                    }
                                />
                                <small>Separe os tamanhos por vírgula.</small>
                            </div>

                            <div className="campo">
                                <label htmlFor="cores">Cores *</label>
                                <input
                                    id="cores"
                                    name="cores"
                                    type="text"
                                    required
                                    placeholder="Ex.: Branco, Preto"
                                    defaultValue={
                                        editando ? coresParaTexto(produto.cores) : ""
                                    }
                                />
                                <small>Separe as cores por vírgula.</small>
                            </div>
                        </div>

                        {/* ----- Materiais do produto ----- */}
                        <div className="campo">
                            <label>Materiais</label>

                            {materiais.map((material, indice) => (
                                <div
                                    className="linha"
                                    key={indice}
                                    style={{
                                        alignItems: "flex-end",
                                        marginBottom: 8,
                                    }}
                                >
                                    <div className="campo">
                                        <label htmlFor={`mat-nome-${indice}`}>
                                            Nome do material
                                        </label>
                                        <input
                                            id={`mat-nome-${indice}`}
                                            type="text"
                                            placeholder="Ex.: Algodão"
                                            value={material.nome}
                                            onChange={(e) =>
                                                atualizarMaterial(
                                                    indice,
                                                    "nome",
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>

                                    <div className="campo campo--grande">
                                        <label htmlFor={`mat-desc-${indice}`}>
                                            Descrição
                                        </label>
                                        <input
                                            id={`mat-desc-${indice}`}
                                            type="text"
                                            placeholder="Ex.: 100% Algodão"
                                            value={material.descricao}
                                            onChange={(e) =>
                                                atualizarMaterial(
                                                    indice,
                                                    "descricao",
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>

                                    <button
                                        type="button"
                                        className="botao botao--perigo"
                                        onClick={() => removerMaterial(indice)}
                                        style={{ marginBottom: 4 }}
                                    >
                                        Remover
                                    </button>
                                </div>
                            ))}

                            <div>
                                <button
                                    type="button"
                                    className="botao botao--claro"
                                    onClick={adicionarMaterial}
                                >
                                    <Icone nome="mais" /> Adicionar material
                                </button>
                            </div>
                            <small>
                                Opcional. Exibe as opções de material na página
                                de detalhes do produto.
                            </small>
                        </div>
                    </section>

                    {/* ----- Estoque e preços ----- */}
                    <section className="caixa">
                        <h2>Estoque e preços</h2>

                        <div className="linha">
                            <div className="campo">
                                <label htmlFor="quantidade_inicial">
                                    Quantidade inicial em estoque
                                </label>
                                <input
                                    id="quantidade_inicial"
                                    name="quantidade_inicial"
                                    type="number"
                                    min="0"
                                    defaultValue={
                                        editando
                                            ? produto.quantidade_inicial ?? 1
                                            : 1
                                    }
                                />
                            </div>

                            <div className="campo">
                                <label htmlFor="quantidade_minima">
                                    Quantidade mínima para compra
                                </label>
                                <input
                                    id="quantidade_minima"
                                    name="quantidade_minima"
                                    type="number"
                                    min="1"
                                    defaultValue={
                                        editando
                                            ? produto.quantidade_minima ?? 1
                                            : 1
                                    }
                                />
                            </div>
                        </div>

                        <div className="linha">
                            <div className="campo">
                                <label htmlFor="preco_varejo">
                                    Preço de varejo (R$)
                                </label>
                                <input
                                    id="preco_varejo"
                                    name="preco_varejo"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    placeholder="0,00"
                                    defaultValue={
                                        editando ? produto.preco_varejo ?? "" : ""
                                    }
                                />
                            </div>

                            <div className="campo">
                                <label htmlFor="preco_atacado">
                                    Preço de atacado (R$)
                                </label>
                                <input
                                    id="preco_atacado"
                                    name="preco_atacado"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    placeholder="0,00"
                                    defaultValue={
                                        editando ? produto.preco_atacado ?? "" : ""
                                    }
                                />
                            </div>
                        </div>

                        <div className="linha">
                            <div className="campo">
                                <label htmlFor="quantidade_atacado">
                                    Quantidade mínima para preço de atacado
                                </label>
                                <input
                                    id="quantidade_atacado"
                                    name="quantidade_atacado"
                                    type="number"
                                    min="1"
                                    defaultValue={
                                        editando
                                            ? produto.quantidade_atacado ?? ""
                                            : ""
                                    }
                                />
                            </div>

                            <div className="campo">
                                <label htmlFor="acrescimo_especial">
                                    Acréscimo especial (R$)
                                </label>
                                <input
                                    id="acrescimo_especial"
                                    name="acrescimo_especial"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    defaultValue={
                                        editando
                                            ? produto.acrescimo_especial ?? ""
                                            : ""
                                    }
                                />
                            </div>
                        </div>
                    </section>

                    {/* ----- Fotos do produto ----- */}
                    <section
                        className="caixa form-area__foto"
                        aria-labelledby="t-foto"
                    >
                        <h2 id="t-foto">Fotos do produto</h2>

                        {editando && imagensExistentes.length > 0 && (
                            <div className="fotos-existentes">
                                {imagensExistentes.map((imagem) => (
                                    <label
                                        key={imagem.id}
                                        className="foto-selecao"
                                        style={{
                                            display: "inline-flex",
                                            flexDirection: "column",
                                            gap: 6,
                                            margin: 8,
                                            cursor: "pointer",
                                        }}
                                    >
                                        <img
                                            src={resolverImagem(imagem)}
                                            alt={
                                                imagem.texto_alternativo ||
                                                produto.nome
                                            }
                                            className="foto-atual"
                                            style={{
                                                width: 120,
                                                height: 120,
                                                objectFit: "cover",
                                                border:
                                                    principalExistente ===
                                                        imagem.id
                                                        ? "3px solid #16834a"
                                                        : "2px solid #ddd",
                                                borderRadius: 8,
                                            }}
                                        />
                                        <span>
                                            <input
                                                type="radio"
                                                name="imagemPrincipal"
                                                checked={
                                                    principalExistente ===
                                                    imagem.id
                                                }
                                                onChange={() => {
                                                    setPrincipalExistente(
                                                        imagem.id
                                                    );
                                                }}
                                            />{" "}
                                            Foto principal
                                        </span>
                                        {imagem.imagem_principal && (
                                            <small>Principal atualmente</small>
                                        )}
                                    </label>
                                ))}
                            </div>
                        )}

                        <label className="upload">
                            <Icone nome="imagem" tamanho={36} />
                            <span>
                                Escolha uma ou várias imagens do produto
                            </span>
                            <input
                                type="file"
                                name="fotos"
                                accept="image/png, image/jpeg, image/webp"
                                multiple
                                onChange={selecionarFotos}
                            />
                        </label>

                        {previewsNovas.length > 0 && (
                            <div className="fotos-novas">
                                <h3>Novas imagens selecionadas</h3>
                                <p className="caixa__ajuda">
                                    Selecione qual das novas imagens será a
                                    principal.
                                </p>
                                <div
                                    style={{
                                        display: "flex",
                                        flexWrap: "wrap",
                                        gap: 12,
                                    }}
                                >
                                    {previewsNovas.map((foto, indice) => (
                                        <label
                                            key={`${foto.arquivo.name}-${indice}`}
                                            style={{
                                                display: "flex",
                                                flexDirection: "column",
                                                gap: 6,
                                                cursor: "pointer",
                                            }}
                                        >
                                            <img
                                                src={foto.url}
                                                alt={`Prévia ${indice + 1}`}
                                                style={{
                                                    width: 120,
                                                    height: 120,
                                                    objectFit: "cover",
                                                    borderRadius: 8,
                                                    border:
                                                        principalExistente ===
                                                            null &&
                                                            principalNova === indice
                                                            ? "3px solid #16834a"
                                                            : "2px solid #ddd",
                                                }}
                                            />
                                            <span>
                                                <input
                                                    type="radio"
                                                    name="fotoNovaPrincipal"
                                                    checked={
                                                        principalExistente ===
                                                        null &&
                                                        principalNova === indice
                                                    }
                                                    onChange={() => {
                                                        setPrincipalExistente(
                                                            null
                                                        );
                                                        setPrincipalNova(indice);
                                                    }}
                                                />{" "}
                                                Foto principal
                                            </span>
                                            <small>{foto.arquivo.name}</small>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}

                        <p className="caixa__ajuda">
                            Formatos JPG, PNG ou WEBP. Você pode escolher a foto
                            principal entre as imagens atuais e as novas.
                        </p>
                    </section>
                </div>

                {/* ----- Ações ----- */}
                <div className="rodape-form" style={{ marginTop: 20 }}>
                    {editando ? (
                        <button
                            type="button"
                            className="botao botao--perigo"
                            onClick={aoExcluir}
                        >
                            <Icone nome="lixeira" /> Excluir produto
                        </button>
                    ) : (
                        <span />
                    )}

                    <div className="rodape-form__botoes">
                        <Link
                            className="botao botao--claro"
                            to={`${ROTA_BASE}/produtos`}
                        >
                            Cancelar
                        </Link>

                        <button
                            type="submit"
                            className="botao botao--azul"
                            disabled={salvando}
                        >
                            {salvando
                                ? "Salvando..."
                                : editando
                                    ? "Salvar alterações"
                                    : "Salvar produto"}
                        </button>
                    </div>
                </div>
            </form>
        </>
    );
}