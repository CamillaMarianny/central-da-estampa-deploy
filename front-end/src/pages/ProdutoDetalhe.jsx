import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { api } from "../services/api";
import "../css/pages/produtoDetalhe.css";

const API_URL = (
    import.meta.env.VITE_API_URL ||
    "http://127.0.0.1:8000/api"
).replace(/\/+$/, "");

const API_ORIGIN = API_URL.replace(/\/api\/?$/, "");

function resolverImagem(caminho) {
    if (!caminho) return null;

    if (/^(https?:\/\/|data:|blob:)/i.test(caminho)) {
        return caminho;
    }

    return `${API_ORIGIN}/${caminho.replace(/^\/+/, "")}`;
}

const TAMANHOS_ESPECIAIS = ["G1", "G2", "G3", "G4"];
const WHATSAPP_PADRAO = "5561993401162";

// Imagem usada quando o produto não tem foto
const SEM_FOTO =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="100%" height="100%" fill="#f0f0f0"/><text x="50%" y="50%" fill="#999" font-family="sans-serif" font-size="28" text-anchor="middle">Sem imagem</text></svg>'
    );

// Cores conhecidas para produtos cadastrados sem código hexadecimal
const CORES_CONHECIDAS = {
    preto: "#000000",
    branco: "#FFFFFF",
    cinza: "#808080",
    "azul marinho": "#001F3F",
    azul: "#4169E1",
    "azul royal": "#4169E1",
    verde: "#008000",
    vermelho: "#D32F2F",
    laranja: "#FF8C00",
    amarelo: "#FFD700",
};

// Trata listas paginadas do Django
const lista = (d) => d.results ?? d;

// Formata valores em reais
const moeda = (v) => `R$ ${Number(v || 0).toFixed(2).replace(".", ",")}`;

// Organiza as fotos, colocando a principal primeiro
function fotosDoProduto(p) {
    const imgs = [...(p.imagens ?? [])].sort(
        (a, b) =>
            Number(b.imagem_principal) -
            Number(a.imagem_principal)
    );

    const urls = imgs
        .map((imagem) =>
            resolverImagem(imagem.arquivo) ||
            resolverImagem(imagem.url_imagem)
        )
        .filter(Boolean);

    return urls.length ? urls : [SEM_FOTO];
}
// Adapta os dados recebidos da API
function adaptarProduto(p) {
    const cores = (p.cores ?? [])
        .map((c) => (typeof c === "string" ? { nome: c } : c))
        .map((c) => ({
            nome: c.nome,
            hex:
                c.hex ||
                CORES_CONHECIDAS[c.nome?.toLowerCase().trim()] ||
                "#CCCCCC",
        }));

    const materiais = (p.materiais ?? []).map((m) =>
        typeof m === "string" ? { nome: m, descricao: "" } : m
    );

    return {
        id: p.id,
        categoria: p.categoria,
        ehCamisa: p.tipo === "camisa",
        nome: p.nome,
        subtitulo: p.subtitulo || "",
        sobre: p.descricao || "Sem descrição.",
        tecnica: p.tecnica || "Consulte as técnicas disponíveis",
        areaImpressao:
            p.area_impressao || "Consulte a área de impressão com a loja.",
        tamanhos: (p.tamanhos ?? []).map(String),
        cores,
        materiais,
        modelos: p.modelos ?? [],
        qtdMinima: Math.max(1, Number(p.quantidade_minima) || 1),
        quantidadeInicial: Math.max(1, Number(p.quantidade_inicial) || 1),
        qtdAtacado: Math.max(0, Number(p.quantidade_atacado) || 0),
        precoVarejo:
            p.preco_varejo == null || p.preco_varejo === ""
                ? null
                : Number(p.preco_varejo),
        precoAtacado:
            p.preco_atacado == null || p.preco_atacado === ""
                ? null
                : Number(p.preco_atacado),
        acrescimo: Number(p.acrescimo_especial) || 0,
        fotos: fotosDoProduto(p),
    };
}

/* ================= Ícones ================= */

function Icone({ d, tamanho = 24, tracado = false }) {
    return (
        <svg
            viewBox="0 0 24 24"
            width={tamanho}
            height={tamanho}
            aria-hidden="true"
            fill={tracado ? "none" : "currentColor"}
            stroke={tracado ? "currentColor" : "none"}
            strokeWidth="1.5"
        >
            <path d={d} />
        </svg>
    );
}

const ICONES = {
    carrinho:
        "M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 20 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z",
    mais: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z",
    menos: "M19 13H5v-2h14v2z",
    regua:
        "M21 6H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 10H3V8h2v4h2V8h2v4h2V8h2v4h2V8h2v4h2V8h2v8z",
    caixa:
        "M12 2 3 7v10l9 5 9-5V7l-9-5zm0 2.2 6.5 3.6L12 11.4 5.5 7.8 12 4.2zM5 9.5l6 3.3v6.5l-6-3.3V9.5zm8 9.8v-6.5l6-3.3v6.5l-6 3.3z",
    impressao:
        "M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z",
};

/* ================= Componentes auxiliares ================= */

function Contador({ rotulo, valor, aoMudar }) {
    return (
        <div className="pd-contador">
            <button
                type="button"
                aria-label={`Diminuir ${rotulo}`}
                onClick={() => aoMudar(-1)}
            >
                −
            </button>

            <span>{valor}</span>

            <button
                type="button"
                aria-label={`Aumentar ${rotulo}`}
                onClick={() => aoMudar(1)}
            >
                +
            </button>
        </div>
    );
}

function CampoTamanho({ rotulo, valor, aoMudar }) {
    return (
        <div className="pd__tamanho">
            <span className="pd__tamanho-rotulo">{rotulo}</span>
            <Contador
                rotulo={rotulo}
                valor={valor}
                aoMudar={aoMudar}
            />
        </div>
    );
}

function Migalhas({ nome }) {
    return (
        <nav className="pd__migalhas" aria-label="Você está em">
            <Link to="/">Início</Link> &gt; <span>{nome}</span>
        </nav>
    );
}

/* ================= Produtos relacionados ================= */

function Relacionados({ produto }) {
    const [relacionados, setRelacionados] = useState([]);
    const [whatsapp, setWhatsapp] = useState(WHATSAPP_PADRAO);

    useEffect(() => {
        let ativo = true;

        api.listarProdutos()
            .then((d) => {
                if (!ativo) return;

                const outros = lista(d).filter(
                    (p) => p.id !== produto.id && p.ativo !== false
                );

                outros.sort(
                    (a, b) =>
                        Number(b.categoria === produto.categoria) -
                        Number(a.categoria === produto.categoria)
                );

                setRelacionados(outros.slice(0, 5));
            })
            .catch(() => { });

        api.buscarConfiguracao()
            .then((c) => {
                if (ativo && c.whatsapp) {
                    setWhatsapp(c.whatsapp);
                }
            })
            .catch(() => { });

        return () => {
            ativo = false;
        };
    }, [produto.id, produto.categoria]);

    if (relacionados.length === 0) return null;

    return (
        <section className="pd__relacionados" aria-labelledby="pd-rel">
            <h2 id="pd-rel" className="pd__relacionados-titulo">
                PRODUTOS RELACIONADOS
            </h2>

            <div className="pd__relacionados-grade">
                {relacionados.map((p) => (
                    <article className="pd-card" key={p.id}>
                        <img
                            src={fotosDoProduto(p)[0]}
                            alt={p.nome}
                            className="pd-card__foto"
                        />

                        <h3>{p.nome}</h3>
                        <p>{p.subtitulo || p.descricao || "Varejo e Atacado."}</p>

                        <div className="pd-card__botoes">
                            <Link
                                to={`/produto/${p.id}`}
                                className="pd-card__botao pd-card__botao--azul"
                            >
                                Ver mais
                            </Link>

                            <a
                                className="pd-card__botao pd-card__botao--laranja"
                                href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                                    `Olá, gostaria de informações sobre ${p.nome}.`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Compre aqui
                            </a>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

/* ================= Página de detalhes ================= */

export default function ProdutoDetalhe() {
    const { id } = useParams();

    const [estado, setEstado] = useState({
        idCarregado: null,
        produto: null,
    });

    useEffect(() => {
        window.scrollTo(0, 0);

        let ativo = true;

        api.buscarProduto(id)
            .then((p) => {
                if (ativo) {
                    setEstado({
                        idCarregado: id,
                        produto: adaptarProduto(p),
                    });
                }
            })
            .catch(() => {
                if (ativo) {
                    setEstado({
                        idCarregado: id,
                        produto: null,
                    });
                }
            });

        return () => {
            ativo = false;
        };
    }, [id]);

    const carregando = estado.idCarregado !== id;
    const produto = estado.produto;

    if (carregando) {
        return (
            <main className="pd pd--estado">
                <h2>Carregando detalhes do produto...</h2>
            </main>
        );
    }

    if (!produto) {
        return (
            <main className="pd pd--estado">
                <h2>Produto não encontrado</h2>
                <Link
                    to="/produtos"
                    className="pd__comprar pd__comprar--estado"
                >
                    Voltar para Produtos
                </Link>
            </main>
        );
    }

    return (
        <ProdutoDetalheConteudo
            key={produto.id}
            produto={produto}
        />
    );
}

/* ================= Conteúdo do produto ================= */

function ProdutoDetalheConteudo({ produto }) {
    const { adicionarAoCarrinho } = useCart();
    const { ehCamisa } = produto;

    const [fotoIdx, setFotoIdx] = useState(0);
    const [corIdx, setCorIdx] = useState(0);
    const [modeloIdx, setModeloIdx] = useState(0);
    const [materialIdx, setMaterialIdx] = useState(0);
    const [adicionado, setAdicionado] = useState(false);

    // Tamanhos cadastrados para este produto
    const tams = produto.tamanhos.map((t) => String(t).toUpperCase());

    const especiais = tams.filter((t) =>
        TAMANHOS_ESPECIAIS.includes(t)
    );

    const normais = tams.filter(
        (t) => !TAMANHOS_ESPECIAIS.includes(t)
    );

    const tamanhosBrinde = produto.tamanhos.length
        ? produto.tamanhos
        : ["Único"];

    const todosTamanhos = ehCamisa
        ? [...normais, ...especiais]
        : tamanhosBrinde;

    // Quantidades por tamanho. A quantidade inicial fica no primeiro tamanho
    // e nunca começa abaixo da quantidade mínima de compra.
    const [qtds, setQtds] = useState(() => {
        const quantidadeInicial = Math.max(
            produto.qtdMinima,
            produto.quantidadeInicial
        );

        return Object.fromEntries(
            todosTamanhos.map((t, i) => [
                t,
                i === 0 ? quantidadeInicial : 0,
            ])
        );
    });

    function alterarQtd(tamanho, delta) {
        setQtds((prev) => ({
            ...prev,
            [tamanho]: Math.max(0, (prev[tamanho] || 0) + delta),
        }));
    }

    // Cálculo de preço
    const totalUnidades = Object.values(qtds).reduce(
        (soma, q) => soma + q,
        0
    );

    const temAtacado =
        produto.precoAtacado > 0 && produto.qtdAtacado > 0;

    const atacadoAplicado =
        temAtacado && totalUnidades >= produto.qtdAtacado;

    const precoUnit = atacadoAplicado
        ? produto.precoAtacado
        : produto.precoVarejo;

    const qtdTexto =
        `${produto.qtdMinima} un (Varejo)` +
        (produto.qtdAtacado > 0
            ? ` / ${produto.qtdAtacado} un (Atacado)`
            : "");

    // Adiciona os itens ao carrinho
    function adicionar() {
        const escolhidos = Object.entries(qtds).filter(
            ([, quantidade]) => quantidade > 0
        );

        if (escolhidos.length === 0) {
            alert("Escolha a quantidade de pelo menos um tamanho.");
            return;
        }

        if (totalUnidades < produto.qtdMinima) {
            alert(
                `A quantidade mínima deste produto é de ${produto.qtdMinima} unidades.`
            );
            return;
        }

        const corNome = produto.cores[corIdx]?.nome || "Padrão";
        const materialNome =
            produto.materiais[materialIdx]?.nome || "";

        escolhidos.forEach(([tamanho, quantidade]) => {
            adicionarAoCarrinho({
                produtoId: produto.id,
                nome: produto.nome,
                imagem: produto.fotos[fotoIdx],
                preco:
                    (Number(precoUnit) || 0) +
                    (especiais.includes(tamanho)
                        ? produto.acrescimo
                        : 0),
                // Metadados usados pelo CartContext para recalcular o atacado
                // considerando todas as variações do mesmo produto.
                precoVarejo: produto.precoVarejo ?? 0,
                precoAtacado: produto.precoAtacado ?? 0,
                quantidadeAtacado: produto.qtdAtacado,
                quantidadeMinima: produto.qtdMinima,
                adicionalTamanho: especiais.includes(tamanho)
                    ? produto.acrescimo
                    : 0,
                tamanho,
                cor: corNome,
                modelo: ehCamisa
                    ? produto.modelos[modeloIdx] || null
                    : null,
                material: materialNome,
                quantidade,
            });
        });

        setAdicionado(true);
        setTimeout(() => setAdicionado(false), 2000);
    }

    return (
        <main className={`pd ${ehCamisa ? "pd--camisa" : "pd--brinde"}`}>
            <div className="pd__largura">
                {ehCamisa ? (
                    <h1 className="pd__titulo pd__titulo--topo">
                        {produto.nome}
                    </h1>
                ) : (
                    <Migalhas nome={produto.nome} />
                )}

                <div className="pd__grade">
                    {/* COLUNA ESQUERDA */}
                    <div className="pd__esq">
                        <div className="pd__galeria">
                            <img
                                className="pd__foto-principal"
                                src={produto.fotos[fotoIdx]}
                                alt={produto.nome}
                                onError={(e) => {
                                    e.currentTarget.src = SEM_FOTO;
                                }}
                            />

                            <div className="pd__miniaturas">
                                {produto.fotos.map((foto, i) => (
                                    <button
                                        type="button"
                                        key={i}
                                        className={`pd__miniatura ${fotoIdx === i
                                                ? "pd__miniatura--ativa"
                                                : ""
                                            }`}
                                        onClick={() => setFotoIdx(i)}
                                        aria-label={`Ver foto ${i + 1}`}
                                    >
                                        <img
                                            src={foto}
                                            alt=""
                                            onError={(e) => {
                                                e.currentTarget.src = SEM_FOTO;
                                            }}
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>

                        <section className="pd__sobre">
                            <h2>Sobre a peça</h2>
                            <p className="pd__sobre-texto">
                                {produto.sobre}
                            </p>

                            {ehCamisa ? (
                                <>
                                    <p className="pd__linha">
                                        <strong>Quantidade Mínima:</strong>{" "}
                                        {qtdTexto}
                                    </p>

                                    <p className="pd__linha">
                                        <strong>Técnica de confecção:</strong>{" "}
                                        {produto.tecnica}
                                    </p>
                                </>
                            ) : (
                                <div className="pd__infos">
                                    <div className="pd__info">
                                        <span className="pd__info-icone">
                                            <Icone d={ICONES.caixa} tamanho={30} />
                                        </span>
                                        <div>
                                            <strong>Quantidade Mínima:</strong>
                                            <span>{qtdTexto}</span>
                                        </div>
                                    </div>

                                    <div className="pd__info">
                                        <span className="pd__info-icone">
                                            <Icone d={ICONES.impressao} tamanho={30} />
                                        </span>
                                        <div>
                                            <strong>Técnica de confecção:</strong>
                                            <span>{produto.tecnica}</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <details className="pd__acordeao">
                                <summary>
                                    Área de impressão
                                    <span className="pd__mais">
                                        <Icone d={ICONES.mais} tamanho={32} />
                                    </span>
                                    <span className="pd__menos">
                                        <Icone d={ICONES.menos} tamanho={32} />
                                    </span>
                                </summary>

                                <p>{produto.areaImpressao}</p>
                            </details>
                        </section>
                    </div>

                    {/* COLUNA DIREITA */}
                    <div className="pd__dir">
                        {ehCamisa ? (
                            <Migalhas nome={produto.nome} />
                        ) : (
                            <h1 className="pd__titulo">{produto.nome}</h1>
                        )}

                        {produto.subtitulo && (
                            <p className="pd__subtitulo">
                                {produto.subtitulo}
                            </p>
                        )}

                        {/* Modelo: somente para camisas */}
                        {ehCamisa && produto.modelos.length > 0 && (
                            <div className="pd__bloco">
                                <h3>Modelo</h3>

                                <div className="pd__modelos">
                                    {produto.modelos.map((modelo, i) => (
                                        <button
                                            type="button"
                                            key={modelo}
                                            className={`pd__modelo ${modeloIdx === i
                                                    ? "pd__modelo--ativo"
                                                    : ""
                                                }`}
                                            aria-pressed={modeloIdx === i}
                                            onClick={() => setModeloIdx(i)}
                                        >
                                            {modelo}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Cores */}
                        {produto.cores.length > 0 && (
                            <div className="pd__bloco">
                                <h3>Cor</h3>

                                <div className="pd__cores">
                                    {produto.cores.map((cor, i) => (
                                        <button
                                            type="button"
                                            key={`${cor.nome}-${i}`}
                                            className={`pd__cor ${corIdx === i
                                                    ? "pd__cor--ativa"
                                                    : ""
                                                }`}
                                            style={{
                                                "--cor": cor.hex,
                                            }}
                                            aria-label={cor.nome}
                                            aria-pressed={corIdx === i}
                                            onClick={() => setCorIdx(i)}
                                        >
                                            <span />
                                            <small>{cor.nome}</small>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Tamanho e quantidade */}
                        <div className="pd__bloco">
                            <h3>Tamanho e Quantidade</h3>

                            <p className="pd__medidas">
                                <Icone d={ICONES.regua} tamanho={28} />
                                Tabela de Medidas
                            </p>

                            {ehCamisa ? (
                                todosTamanhos.length > 0 ? (
                                    <>
                                        {normais.length > 0 && (
                                            <div className="pd__tamanhos">
                                                {normais.map((t) => (
                                                    <CampoTamanho
                                                        key={t}
                                                        rotulo={t}
                                                        valor={qtds[t] ?? 0}
                                                        aoMudar={(d) =>
                                                            alterarQtd(t, d)
                                                        }
                                                    />
                                                ))}
                                            </div>
                                        )}

                                        {especiais.length > 0 && (
                                            <>
                                                <h4 className="pd__especiais">
                                                    Tamanhos Especiais
                                                    {produto.acrescimo > 0 &&
                                                        ` (+ ${moeda(produto.acrescimo)})`}
                                                </h4>

                                                <div className="pd__tamanhos">
                                                    {especiais.map((t) => (
                                                        <CampoTamanho
                                                            key={t}
                                                            rotulo={t}
                                                            valor={qtds[t] ?? 0}
                                                            aoMudar={(d) =>
                                                                alterarQtd(t, d)
                                                            }
                                                        />
                                                    ))}
                                                </div>
                                            </>
                                        )}
                                    </>
                                ) : (
                                    <p>
                                        Consulte os tamanhos disponíveis com a loja.
                                    </p>
                                )
                            ) : (
                                <div className="pd__tamanhos">
                                    {tamanhosBrinde.map((t) => (
                                        <CampoTamanho
                                            key={t}
                                            rotulo={t}
                                            valor={qtds[t] ?? 0}
                                            aoMudar={(d) => alterarQtd(t, d)}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Material */}
                        {produto.materiais.length > 0 && (
                            <div className="pd__bloco">
                                <h3>Material</h3>

                                <div className="pd__materiais">
                                    {produto.materiais.map((m, i) => {
                                        const ativo = materialIdx === i;

                                        return (
                                            <button
                                                type="button"
                                                key={`${m.nome}-${i}`}
                                                aria-pressed={ativo}
                                                className={`pd__material ${ativo
                                                        ? "pd__material--ativo"
                                                        : ""
                                                    }`}
                                                onClick={() =>
                                                    setMaterialIdx(i)
                                                }
                                            >
                                                <span className="pd__material-nome">
                                                    {m.nome}
                                                </span>

                                                {m.descricao && (
                                                    <span className="pd__material-desc">
                                                        {m.descricao}
                                                    </span>
                                                )}

                                                {ativo && (
                                                    <span className="pd__selo">
                                                        Selecionado
                                                    </span>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Preço e botão */}
                        <div className="pd__compra">
                            {produto.precoVarejo > 0 ? (
                                <>
                                    <div className="pd__preco">
                                        {moeda(precoUnit)}
                                    </div>

                                    <div className="pd__preco-legenda">
                                        Valor por unidade
                                        {atacadoAplicado &&
                                            " (preço de atacado aplicado)"}
                                    </div>

                                    {temAtacado && (
                                        <div className="pd__preco-atacado">
                                            {moeda(produto.precoAtacado)}
                                            /cada a partir de{" "}
                                            {produto.qtdAtacado} unidades
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="pd__preco">
                                    Consulte o valor
                                </div>
                            )}

                            <button
                                type="button"
                                className="pd__comprar"
                                onClick={adicionar}
                            >
                                {!ehCamisa && (
                                    <Icone d={ICONES.carrinho} tamanho={34} />
                                )}

                                {adicionado
                                    ? "Adicionado!"
                                    : "Adicionar ao carrinho"}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Relacionados fica fora da grade de duas colunas */}
                <Relacionados produto={produto} />
            </div>
        </main>
    );
}
