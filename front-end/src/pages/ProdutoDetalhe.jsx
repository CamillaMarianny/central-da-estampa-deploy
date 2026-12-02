import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { api } from "../services/api";
import "../css/pages/produtoDetalhe.css";

// Base da API usada para montar URLs completas de imagens salvas no Django
const API_URL = (
    import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api"
).replace(/\/+$/, "");

const API_ORIGIN = API_URL.replace(/\/api\/?$/, "");

const TAMANHOS_ESPECIAIS = ["G1", "G2", "G3", "G4"];
const WHATSAPP_PADRAO = "5561993401162";

// Imagem placeholder exibida quando o produto não possui foto ou ocorre erro no carregamento
const SEM_FOTO =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="100%" height="100%" fill="#f8f8f8"/><text x="50%" y="50%" fill="#888" font-family="sans-serif" font-size="26" text-anchor="middle">Sem imagem</text></svg>'
    );

// Fallback de cores caso o produto venha do banco sem código hexadecimal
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

const ICONES_PREENCHIDOS = {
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

/* ================= Utilitários ================= */

// Trata respostas paginadas do Django REST Framework (results) ou listas diretas
const extrairLista = (dados) => dados.results ?? dados;

// Formata valores numéricos para moeda brasileira
const formatarMoeda = (valor) =>
    `R$ ${Number(valor || 0).toFixed(2).replace(".", ",")}`;

// Converte caminhos relativos vindos do Django (ex.: /media/...) em URLs absolutas
function resolverImagem(caminho) {
    if (!caminho) return null;

    if (/^(https?:\/\/|data:|blob:)/i.test(caminho)) {
        return caminho;
    }

    return `${API_ORIGIN}/${caminho.replace(/^\/+/, "")}`;
}

// Ordena as imagens colocando a principal primeiro e aplica fallback se não houver fotos
function obterFotosDoProduto(produto) {
    const ordenadas = [...(produto.imagens ?? [])].sort(
        (a, b) => Number(b.imagem_principal) - Number(a.imagem_principal)
    );

    const urls = ordenadas
        .map(
            (img) =>
                resolverImagem(img.arquivo) || resolverImagem(img.url_imagem)
        )
        .filter(Boolean);

    return urls.length ? urls : [SEM_FOTO];
}

// Normaliza os dados brutos da API para o formato esperado pelos componentes da página
function adaptarProduto(dados) {
    const cores = (dados.cores ?? [])
        .map((cor) => (typeof cor === "string" ? { nome: cor } : cor))
        .map((cor) => ({
            nome: cor.nome,
            hex:
                cor.hex ||
                CORES_CONHECIDAS[cor.nome?.toLowerCase().trim()] ||
                "#CCCCCC",
        }));

    const materiais = (dados.materiais ?? []).map((mat) =>
        typeof mat === "string" ? { nome: mat, descricao: "" } : mat
    );

    return {
        id: dados.id,
        categoria: dados.categoria,
        ehCamisa: dados.tipo === "camisa",
        nome: dados.nome,
        subtitulo: dados.subtitulo || "",
        sobre: dados.descricao || "Sem descrição.",
        tecnica: dados.tecnica || "Consulte as técnicas disponíveis",
        areaImpressao:
            dados.area_impressao || "Consulte a área de impressão com a loja.",
        tamanhos: (dados.tamanhos ?? []).map(String),
        cores,
        materiais,
        modelos: dados.modelos ?? [],
        qtdMinima: Math.max(1, Number(dados.quantidade_minima) || 1),
        quantidadeInicial: Math.max(1, Number(dados.quantidade_inicial) || 1),
        qtdAtacado: Math.max(0, Number(dados.quantidade_atacado) || 0),
        // Mantém null quando o preço não foi cadastrado (exibe "Consulte o valor")
        precoVarejo:
            dados.preco_varejo == null || dados.preco_varejo === ""
                ? null
                : Number(dados.preco_varejo),
        precoAtacado:
            dados.preco_atacado == null || dados.preco_atacado === ""
                ? null
                : Number(dados.preco_atacado),
        acrescimo: Number(dados.acrescimo_especial) || 0,
        fotos: obterFotosDoProduto(dados),
    };
}

/* ================= Ícones ================= */

function Icone({ nome, tamanho = 24 }) {
    return (
        <svg
            viewBox="0 0 24 24"
            width={tamanho}
            height={tamanho}
            aria-hidden="true"
            fill="currentColor"
        >
            <path d={ICONES_PREENCHIDOS[nome]} />
        </svg>
    );
}

// Renderiza a silhueta da camiseta conforme o modelo (babylook ou tradicional)
function IconeModeloCamisa({ nomeModelo }) {
    const ehBabylook = nomeModelo.toLowerCase().includes("babylook");

    if (ehBabylook) {
        return (
            <svg
                viewBox="0 0 48 48"
                width="42"
                height="42"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M17 8c2 3.5 12 3.5 14 0l9 6-4 8-5-3-1 21H18l-1-21-5 3-4-8 9-6z" />
            </svg>
        );
    }

    return (
        <svg
            viewBox="0 0 48 48"
            width="42"
            height="42"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M16 8c2.5 3 13.5 3 16 0l10 6-4 9-6-3v20H16V20l-6 3-4-9 10-6z" />
        </svg>
    );
}

/* ================= Componentes base ================= */

function Migalhas({ nomeProduto, origem }) {
    const destino = origem?.rota || "/";
    const texto = origem?.label || "Início";

    return (
        <nav className="migalhas" aria-label="Você está em">
            <Link to={destino}>{texto}</Link>
            <span aria-hidden="true"> &gt; </span>
            <span>{nomeProduto}</span>
        </nav>
    );
}

function ContadorQuantidade({ rotulo, valor, aoAlterar }) {
    return (
        <div className="contador-quantidade">
            <button
                type="button"
                aria-label={`Diminuir quantidade de ${rotulo}`}
                onClick={() => aoAlterar(-1)}
            >
                −
            </button>
            <span>{valor}</span>
            <button
                type="button"
                aria-label={`Aumentar quantidade de ${rotulo}`}
                onClick={() => aoAlterar(1)}
            >
                +
            </button>
        </div>
    );
}

/* ================= Seções da página ================= */

function GaleriaProduto({ fotos, nome, fotoAtiva, aoSelecionarFoto }) {
    const tratarErroImagem = (e) => {
        e.currentTarget.src = SEM_FOTO;
    };

    return (
        <div className="galeria-produto">
            <div className="galeria-principal">
                <img
                    src={fotos[fotoAtiva]}
                    alt={nome}
                    onError={tratarErroImagem}
                />
            </div>

            {/* Exibe a coluna de miniaturas apenas quando o produto tem mais de 1 foto */}
            {fotos.length > 1 && (
                <div className="galeria-miniaturas">
                    {fotos.map((foto, index) => (
                        <button
                            type="button"
                            key={index}
                            className={`miniatura-btn ${fotoAtiva === index ? "ativa" : ""
                                }`}
                            onClick={() => aoSelecionarFoto(index)}
                            aria-label={`Ver foto ${index + 1}`}
                        >
                            <img src={foto} alt="" onError={tratarErroImagem} />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

function SobreProduto({ produto, textoQuantidade }) {
    return (
        <section className="secao-sobre">
            <h2>Sobre a peça</h2>
            <p className="sobre-descricao">{produto.sobre}</p>

            {/* Destaques com ícones para quantidade mínima e técnica (usado em camisas e brindes) */}
            <div className="sobre-destaques">
                <div className="destaque-item">
                    <span className="destaque-icone">
                        <Icone nome="caixa" tamanho={24} />
                    </span>
                    <div>
                        <strong>Quantidade Mínima:</strong>
                        <span>{textoQuantidade}</span>
                    </div>
                </div>

                <div className="destaque-item">
                    <span className="destaque-icone">
                        <Icone nome="impressao" tamanho={24} />
                    </span>
                    <div>
                        <strong>Técnica de confecção:</strong>
                        <span>{produto.tecnica}</span>
                    </div>
                </div>
            </div>

            <details className="acordeao-impressao">
                <summary>
                    <span>Área de impressão</span>
                    <span className="icone-abrir">
                        <Icone nome="mais" tamanho={26} />
                    </span>
                    <span className="icone-fechar">
                        <Icone nome="menos" tamanho={26} />
                    </span>
                </summary>
                <p>{produto.areaImpressao}</p>
            </details>
        </section>
    );
}

function SeletorModelos({ modelos, modeloAtivo, aoSelecionar }) {
    if (modelos.length === 0) return null;

    return (
        <div className="bloco-opcao">
            <h3>Modelo</h3>
            <div className="lista-modelos">
                {modelos.map((modelo, index) => (
                    <button
                        type="button"
                        key={modelo}
                        className={`opcao-modelo ${modeloAtivo === index ? "ativo" : ""
                            }`}
                        aria-pressed={modeloAtivo === index}
                        onClick={() => aoSelecionar(index)}
                    >
                        <IconeModeloCamisa nomeModelo={modelo} />
                        <span>{modelo}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}

function SeletorCores({ cores, corAtiva, aoSelecionar }) {
    if (cores.length === 0) return null;

    return (
        <div className="bloco-opcao">
            <h3>Cor</h3>
            <div className="lista-cores">
                {cores.map((cor, index) => (
                    <button
                        type="button"
                        key={`${cor.nome}-${index}`}
                        className={`opcao-cor ${corAtiva === index ? "ativa" : ""
                            }`}
                        style={{ "--cor-amostra": cor.hex }}
                        title={cor.nome}
                        aria-label={cor.nome}
                        aria-pressed={corAtiva === index}
                        onClick={() => aoSelecionar(index)}
                    />
                ))}
            </div>
        </div>
    );
}

function SeletorTamanhos({
    ehCamisa,
    tamanhosNormais,
    tamanhosEspeciais,
    tamanhosBrinde,
    acrescimo,
    quantidades,
    aoAlterarQuantidade,
}) {
    const renderizarGrade = (listaTamanhos) => (
        <div className="grade-tamanhos">
            {listaTamanhos.map((tamanho) => (
                <div className="item-tamanho" key={tamanho}>
                    <span className="rotulo-tamanho">{tamanho}</span>
                    <ContadorQuantidade
                        rotulo={tamanho}
                        valor={quantidades[tamanho] ?? 0}
                        aoAlterar={(delta) =>
                            aoAlterarQuantidade(tamanho, delta)
                        }
                    />
                </div>
            ))}
        </div>
    );

    const semTamanhosCamisa =
        ehCamisa &&
        tamanhosNormais.length === 0 &&
        tamanhosEspeciais.length === 0;

    return (
        <div className="bloco-opcao">
            <h3>Tamanho e Quantidade</h3>

            <p className="link-medidas">
                <Icone nome="regua" tamanho={20} />
                Tabela de Medidas
            </p>

            {semTamanhosCamisa ? (
                <p className="aviso-indisponivel">
                    Consulte os tamanhos disponíveis com a loja.
                </p>
            ) : ehCamisa ? (
                <>
                    {tamanhosNormais.length > 0 &&
                        renderizarGrade(tamanhosNormais)}

                    {tamanhosEspeciais.length > 0 && (
                        <>
                            <h4 className="subtitulo-especiais">
                                Tamanhos Especiais
                                {acrescimo > 0 &&
                                    ` (+ ${formatarMoeda(acrescimo)})`}
                            </h4>
                            {renderizarGrade(tamanhosEspeciais)}
                        </>
                    )}
                </>
            ) : (
                renderizarGrade(tamanhosBrinde)
            )}
        </div>
    );
}

function SeletorMateriais({ materiais, materialAtivo, aoSelecionar }) {
    if (materiais.length === 0) return null;

    return (
        <div className="bloco-opcao">
            <h3>Material</h3>
            <div className="lista-materiais">
                {materiais.map((material, index) => {
                    const ativo = materialAtivo === index;

                    return (
                        <button
                            type="button"
                            key={`${material.nome}-${index}`}
                            aria-pressed={ativo}
                            className={`card-material ${ativo ? "ativo" : ""}`}
                            onClick={() => aoSelecionar(index)}
                        >
                            {ativo && (
                                <span className="selo-selecionado">
                                    Selecionado
                                </span>
                            )}

                            <span className="card-material-nome">
                                {material.nome}
                            </span>

                            {material.descricao && (
                                <span className="card-material-desc">
                                    {material.descricao}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

function ProdutosRelacionados({ produtoAtual }) {
    const [relacionados, setRelacionados] = useState([]);
    const [whatsapp, setWhatsapp] = useState(WHATSAPP_PADRAO);

    // Busca até 5 produtos ativos priorizando os da mesma categoria do produto atual
    useEffect(() => {
        let ativo = true;

        api.listarProdutos()
            .then((dados) => {
                if (!ativo) return;

                const filtrados = extrairLista(dados)
                    .filter((p) => p.id !== produtoAtual.id && p.ativo !== false)
                    .sort(
                        (a, b) =>
                            Number(b.categoria === produtoAtual.categoria) -
                            Number(a.categoria === produtoAtual.categoria)
                    );

                setRelacionados(filtrados.slice(0, 5));
            })
            .catch(() => { });

        api.buscarConfiguracao()
            .then((config) => {
                if (ativo && config.whatsapp) {
                    setWhatsapp(config.whatsapp);
                }
            })
            .catch(() => { });

        return () => {
            ativo = false;
        };
    }, [produtoAtual.id, produtoAtual.categoria]);

    if (relacionados.length === 0) return null;

    return (
        <section
            className="secao-relacionados"
            aria-labelledby="titulo-relacionados"
        >
            <h2 id="titulo-relacionados" className="titulo-relacionados">
                Produtos Relacionados
            </h2>

            <div className="grade-relacionados">
                {relacionados.map((item) => (
                    <article className="card-relacionado" key={item.id}>
                        <img
                            src={obterFotosDoProduto(item)[0]}
                            alt={item.nome}
                            className="card-relacionado-foto"
                            onError={(e) => {
                                e.currentTarget.src = SEM_FOTO;
                            }}
                        />

                        <h3>{item.nome}</h3>
                        <p>
                            {item.subtitulo ||
                                item.descricao ||
                                "Varejo e Atacado."}
                        </p>

                        <div className="card-relacionado-acoes">
                            <Link
                                to={`/produto/${item.id}`}
                                state={{
                                    origem: {
                                        label: produtoAtual.nome,
                                        rota: `/produto/${produtoAtual.id}`,
                                    },
                                }}
                                className="btn-card btn-primario"
                            >
                                Ver mais
                            </Link>

                            <a
                                className="btn-card btn-destaque"
                                href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                                    `Olá, gostaria de informações sobre ${item.nome}.`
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

/* ================= Conteúdo principal ================= */

function ConteudoProduto({ produto }) {
    const { adicionarAoCarrinho } = useCart();
    const { ehCamisa } = produto;
    const location = useLocation();
    const origem = location.state?.origem;

    const [fotoAtiva, setFotoAtiva] = useState(0);
    const [corAtiva, setCorAtiva] = useState(0);
    const [modeloAtivo, setModeloAtivo] = useState(0);
    const [materialAtivo, setMaterialAtivo] = useState(0);
    const [adicionado, setAdicionado] = useState(false);
    const [erroCompra, setErroCompra] = useState("");

    // Detecta se o modelo selecionado é Babylook (aceita "Babylook" ou "Babylock")
    const modeloSelecionado = ehCamisa ? produto.modelos[modeloAtivo] || "" : "";
    const ehBabylook = /babyloo?ck?/i.test(modeloSelecionado);

    // Separa tamanhos normais (PP ao GG) e especiais (G1 ao G4)
    const tamanhosPadronizados = produto.tamanhos.map((t) =>
        String(t).toUpperCase()
    );
    const todosTamanhosEspeciais = tamanhosPadronizados.filter((t) =>
        TAMANHOS_ESPECIAIS.includes(t)
    );
    const tamanhosNormais = tamanhosPadronizados.filter(
        (t) => !TAMANHOS_ESPECIAIS.includes(t)
    );

    // Na Babylook, esconde os tamanhos especiais (G1–G4)
    const tamanhosEspeciais = ehBabylook ? [] : todosTamanhosEspeciais;

    const tamanhosBrinde = produto.tamanhos.length
        ? produto.tamanhos
        : ["Único"];

    const todosTamanhos = ehCamisa
        ? [...tamanhosNormais, ...todosTamanhosEspeciais]
        : tamanhosBrinde;

    const tamanhosVisiveis = ehCamisa
        ? [...tamanhosNormais, ...tamanhosEspeciais]
        : tamanhosBrinde;

    // Inicia o primeiro tamanho com a quantidade inicial (nunca abaixo da quantidade mínima)
    const [quantidades, setQuantidades] = useState(() => {
        const quantidadeInicial = Math.max(
            produto.qtdMinima,
            produto.quantidadeInicial
        );

        return Object.fromEntries(
            todosTamanhos.map((tamanho, index) => [
                tamanho,
                index === 0 ? quantidadeInicial : 0,
            ])
        );
    });

    function alterarQuantidade(tamanho, delta) {
        setErroCompra("");
        setQuantidades((anterior) => ({
            ...anterior,
            [tamanho]: Math.max(0, (anterior[tamanho] || 0) + delta),
        }));
    }

    function selecionarModelo(index) {
        setModeloAtivo(index);
        setErroCompra("");

        const novoModelo = produto.modelos[index] || "";
        if (/babyloo?ck?/i.test(novoModelo)) {
            setQuantidades((anterior) => {
                const atualizado = { ...anterior };
                TAMANHOS_ESPECIAIS.forEach((tamanho) => {
                    if (tamanho in atualizado) atualizado[tamanho] = 0;
                });
                return atualizado;
            });
        }
    }

    // Calcula total de unidades e define se o preço de atacado já se aplica
    const totalUnidades = tamanhosVisiveis.reduce(
        (total, tamanho) => total + (quantidades[tamanho] || 0),
        0
    );

    const temAtacado = produto.precoAtacado > 0 && produto.qtdAtacado > 0;
    const atacadoAplicado = temAtacado && totalUnidades >= produto.qtdAtacado;
    const precoUnitario = atacadoAplicado
        ? produto.precoAtacado
        : produto.precoVarejo;

    const textoQuantidade =
        `${produto.qtdMinima} un (Varejo)` +
        (produto.qtdAtacado > 0 ? ` / ${produto.qtdAtacado} un (Atacado)` : "");

    function handleAdicionarAoCarrinho() {
        const selecionados = tamanhosVisiveis
            .map((tamanho) => [tamanho, quantidades[tamanho] || 0])
            .filter(([, qtd]) => qtd > 0);

        if (selecionados.length === 0) {
            setErroCompra("Escolha a quantidade de pelo menos um tamanho.");
            return;
        }

        if (totalUnidades < produto.qtdMinima) {
            setErroCompra(
                `A quantidade mínima deste produto é de ${produto.qtdMinima} unidades.`
            );
            return;
        }

        const corNome = produto.cores[corAtiva]?.nome || "Padrão";
        const materialNome = produto.materiais[materialAtivo]?.nome || "";

        selecionados.forEach(([tamanho, quantidade]) => {
            const valorAcrescimo = tamanhosEspeciais.includes(tamanho)
                ? produto.acrescimo
                : 0;

            adicionarAoCarrinho({
                produtoId: produto.id,
                nome: produto.nome,
                imagem: produto.fotos[fotoAtiva],
                preco: (Number(precoUnitario) || 0) + valorAcrescimo,
                // Metadados usados pelo CartContext para recalcular o atacado
                // somando todas as variações do mesmo produto no carrinho
                precoVarejo: produto.precoVarejo ?? 0,
                precoAtacado: produto.precoAtacado ?? 0,
                quantidadeAtacado: produto.qtdAtacado,
                quantidadeMinima: produto.qtdMinima,
                adicionalTamanho: valorAcrescimo,
                tamanho,
                cor: corNome,
                modelo: ehCamisa ? produto.modelos[modeloAtivo] || null : null,
                material: materialNome,
                quantidade,
            });
        });

        setErroCompra("");
        setAdicionado(true);
        setTimeout(() => setAdicionado(false), 2000);
    }

    return (
        <main
            className={`pagina-produto ${ehCamisa ? "layout-camisa" : "layout-brinde"
                }`}
        >
            <div className="produto-container">
                {/* Migalhas sempre acima da imagem */}
                <Migalhas nomeProduto={produto.nome} origem={origem} />

                <div className="produto-grid">
                    <div className="coluna-galeria">
                        <GaleriaProduto
                            fotos={produto.fotos}
                            nome={produto.nome}
                            fotoAtiva={fotoAtiva}
                            aoSelecionarFoto={setFotoAtiva}
                        />
                        <SobreProduto
                            produto={produto}
                            textoQuantidade={textoQuantidade}
                        />
                    </div>

                    <div className="coluna-opcoes">
                        {/* Título sempre no topo da coluna direita */}
                        <h1 className="produto-titulo">{produto.nome}</h1>

                        {produto.subtitulo && (
                            <p className="produto-subtitulo">
                                {produto.subtitulo}
                            </p>
                        )}

                        {ehCamisa && (
                            <SeletorModelos
                                modelos={produto.modelos}
                                modeloAtivo={modeloAtivo}
                                aoSelecionar={selecionarModelo}
                            />
                        )}

                        <SeletorCores
                            cores={produto.cores}
                            corAtiva={corAtiva}
                            aoSelecionar={setCorAtiva}
                        />

                        <SeletorTamanhos
                            ehCamisa={ehCamisa}
                            tamanhosNormais={tamanhosNormais}
                            tamanhosEspeciais={tamanhosEspeciais}
                            tamanhosBrinde={tamanhosBrinde}
                            acrescimo={produto.acrescimo}
                            quantidades={quantidades}
                            aoAlterarQuantidade={alterarQuantidade}
                        />

                        <SeletorMateriais
                            materiais={produto.materiais}
                            materialAtivo={materialAtivo}
                            aoSelecionar={setMaterialAtivo}
                        />

                        <div className="resumo-compra">
                            <div className="resumo-precos">
                                {produto.precoVarejo > 0 ? (
                                    <>
                                        <div className="preco-principal">
                                            {formatarMoeda(precoUnitario)}
                                        </div>
                                        <p className="preco-legenda">
                                            Valor por unidade
                                            {atacadoAplicado &&
                                                " (preço de atacado aplicado)"}
                                        </p>
                                        {temAtacado && (
                                            <p className="preco-atacado">
                                                {formatarMoeda(
                                                    produto.precoAtacado
                                                )}
                                                /cada a partir de{" "}
                                                {produto.qtdAtacado} unidades
                                            </p>
                                        )}
                                    </>
                                ) : (
                                    <div className="preco-principal">
                                        Consulte o valor
                                    </div>
                                )}
                            </div>

                            {erroCompra && (
                                <p className="mensagem-erro" role="alert">
                                    {erroCompra}
                                </p>
                            )}

                            <button
                                type="button"
                                className="btn-adicionar-carrinho"
                                onClick={handleAdicionarAoCarrinho}
                            >
                                {!ehCamisa && (
                                    <Icone nome="carrinho" tamanho={22} />
                                )}
                                {adicionado
                                    ? "Adicionado!"
                                    : "Adicionar ao carrinho"}
                            </button>
                        </div>
                    </div>
                </div>

                <ProdutosRelacionados produtoAtual={produto} />
            </div>
        </main>
    );
}

/* ================= Página (Container de dados) ================= */

export default function ProdutoDetalhe() {
    const { id } = useParams();
    const [estado, setEstado] = useState({
        idCarregado: null,
        produto: null,
    });

    // Busca o produto sempre que o ID da URL mudar (ex.: clique em produto relacionado)
    useEffect(() => {
        window.scrollTo(0, 0);
        let ativo = true;

        api.buscarProduto(id)
            .then((dados) => {
                if (ativo) {
                    setEstado({
                        idCarregado: id,
                        produto: adaptarProduto(dados),
                    });
                }
            })
            .catch(() => {
                if (ativo) {
                    setEstado({ idCarregado: id, produto: null });
                }
            });

        return () => {
            ativo = false;
        };
    }, [id]);

    const carregando = estado.idCarregado !== id;

    if (carregando) {
        return (
            <main className="pagina-produto estado-pagina">
                <h2>Carregando detalhes do produto...</h2>
            </main>
        );
    }

    if (!estado.produto) {
        return (
            <main className="pagina-produto estado-pagina">
                <h2>Produto não encontrado</h2>
                <Link to="/produtos" className="btn-voltar">
                    Voltar para Produtos
                </Link>
            </main>
        );
    }

    // key={produto.id} força o reset dos estados internos ao trocar de produto
    return (
        <ConteudoProduto key={estado.produto.id} produto={estado.produto} />
    );
}