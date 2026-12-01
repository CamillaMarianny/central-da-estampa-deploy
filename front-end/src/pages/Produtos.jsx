import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import '../css/pages/produtos.css';

// Endereço-base da API Django.
const API_URL = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api").replace(/\/+$/, "");
const API_ORIGIN = API_URL.replace(/\/api\/?$/, "");
const WHATSAPP_PADRAO = "5561993401162";

const extrairLista = (dados) => dados.results ?? dados;

// Converte caminhos relativos vindos do Django (ex.: /media/...) em URLs completas
function resolverImagem(caminho) {
    if (!caminho) return null;
    if (/^(https?:\/\/|data:|blob:)/i.test(caminho)) return caminho;
    return `${API_ORIGIN}/${String(caminho).replace(/^\/+/, "")}`;
}

// Monta o texto de modalidade de venda exibido abaixo do subtítulo no card
function formatarModalidadeVenda(item) {
    const qtdMinima = Math.max(1, Number(item.quantidade_minima) || 1);
    const qtdAtacado = Number(item.quantidade_atacado) || 0;
    const temPrecoVarejo = Number(item.preco_varejo) > 0;
    const temPrecoAtacado = Number(item.preco_atacado) > 0;

    if (qtdMinima > 1) {
        return `Atacado — mín. ${qtdMinima} un.`;
    }

    if (!temPrecoVarejo && (temPrecoAtacado || qtdAtacado > 0)) {
        const minimo = qtdAtacado > 1 ? qtdAtacado : qtdMinima;
        return `Atacado — mín. ${minimo} un.`;
    }

    if (temPrecoAtacado || qtdAtacado > 0) {
        return 'Varejo e Atacado.';
    }

    return 'Varejo.';
}

export default function Produtos() {
    const [produtos, setProdutos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [categoriaAtual, setCategoriaAtual] = useState('todas'); // 'todas' ou ID numérico
    const [dropdownAberto, setDropdownAberto] = useState(false);
    const [carregando, setCarregando] = useState(true);
    const [whatsapp, setWhatsapp] = useState(WHATSAPP_PADRAO);

    useEffect(() => {
        let ativo = true;

        async function carregarCatalogo() {
            try {
                const [dadosProdutos, dadosCategorias] = await Promise.all([
                    api.listarProdutos(),
                    api.listarCategorias(),
                ]);

                if (!ativo) return;

                const listaProdutos = extrairLista(dadosProdutos).filter(
                    (item) => item.ativo !== false
                );

                const listaCategorias = extrairLista(dadosCategorias).filter(
                    (cat) => cat.ativo !== false
                );

                const produtosAdaptados = listaProdutos.map((item) => {
                    const imagemPrincipal =
                        item.imagens?.find((imagem) => imagem.imagem_principal) ||
                        item.imagens?.[0];

                    const imagemUrl =
                        resolverImagem(imagemPrincipal?.arquivo) ||
                        resolverImagem(imagemPrincipal?.url_imagem) ||
                        'https://via.placeholder.com/300x300?text=Sem+Imagem';

                    const subtitulo = (item.subtitulo || '').trim();
                    const modalidade = formatarModalidadeVenda(item);
                    const textoCard = [subtitulo, modalidade].filter(Boolean).join('\n');

                    return {
                        id: item.id,
                        nome: item.nome,
                        categoriaId: item.categoria,
                        categoriaNome: item.categoria_nome || `Categoria ${item.categoria}`,
                        desc: textoCard,
                        img: imagemUrl,
                        linkVerMais: `/produto/${item.id}`,
                    };
                });

                setProdutos(produtosAdaptados);
                setCategorias(listaCategorias);
            } catch (erro) {
                console.error("Erro ao carregar o catálogo:", erro);
            } finally {
                if (ativo) setCarregando(false);
            }
        }

        carregarCatalogo();

        api.buscarConfiguracao()
            .then((config) => {
                if (ativo && config?.whatsapp) setWhatsapp(config.whatsapp);
            })
            .catch(() => { });

        return () => {
            ativo = false;
        };
    }, []);

    // Filtra pelo ID real da categoria no Django
    const produtosFiltrados =
        categoriaAtual === 'todas'
            ? produtos
            : produtos.filter((produto) => produto.categoriaId === categoriaAtual);

    // Conta quantos produtos existem em cada categoria para exibir no filtro
    const contarProdutos = (categoriaId) =>
        produtos.filter((p) => p.categoriaId === categoriaId).length;

    const nomeCategoriaSelecionada =
        categoriaAtual === 'todas'
            ? 'Categorias'
            : categorias.find((c) => c.id === categoriaAtual)?.nome || 'Categorias';

    // Dados enviados ao ProdutoDetalhe para montar a migalha dinâmica
    const origemNavegacao = { label: 'Produtos', rota: '/produtos' };

    return (
        <main className="catalogo-main">
            <h1 className="catalogo-title">PRODUTOS</h1>
            <p className="catalogo-subtitle">
                Encontre a base ideal para a sua ideia. Navegue pelos nossos<br />
                produtos prontos para personalização e dê vida à sua arte.
            </p>

            <div className="catalogo-container">
                {/* Menu lateral de Categorias (Dropdown no Mobile) */}
                <aside className="filtro-card">
                    <button
                        type="button"
                        className="filtro-header"
                        onClick={() => setDropdownAberto(!dropdownAberto)}
                        aria-expanded={dropdownAberto}
                    >
                        <div className="filtro-header-left">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                                <path d="M3 4c0-.55.45-1 1-1h16c.55 0 1 .45 1 1v2c0 .28-.11.53-.29.71L15 12.41V20c0 .55-.45 1-1 1h-4c-.55 0-1-.45-1-1v-7.59L3.29 6.71C3.11 6.53 3 6.28 3 6V4z" />
                            </svg>
                            <h2>{nomeCategoriaSelecionada}</h2>
                        </div>

                        <svg
                            className={`seta-dropdown ${dropdownAberto ? 'aberto' : ''}`}
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            width="22"
                            height="22"
                            fill="currentColor"
                            aria-hidden="true"
                        >
                            <path d="M7 10l5 5 5-5z" />
                        </svg>
                    </button>

                    <ul className={`filtro-lista ${dropdownAberto ? 'mostrar-mobile' : ''}`}>
                        <li
                            className={categoriaAtual === 'todas' ? 'ativo' : ''}
                            onClick={() => {
                                setCategoriaAtual('todas');
                                setDropdownAberto(false);
                            }}
                        >
                            <span className="filtro-item-texto">
                                <span className="radio-falso" aria-hidden="true">
                                    {categoriaAtual === 'todas' && <span className="radio-marcado" />}
                                </span>
                                Todas as categorias
                            </span>
                            <span className="filtro-contador">{produtos.length}</span>
                        </li>

                        {categorias.map((categoria) => (
                            <li
                                key={categoria.id}
                                className={categoriaAtual === categoria.id ? 'ativo' : ''}
                                onClick={() => {
                                    setCategoriaAtual(categoria.id);
                                    setDropdownAberto(false);
                                }}
                            >
                                <span className="filtro-item-texto">
                                    <span className="radio-falso" aria-hidden="true">
                                        {categoriaAtual === categoria.id && <span className="radio-marcado" />}
                                    </span>
                                    {categoria.nome}
                                </span>
                                <span className="filtro-contador">
                                    {contarProdutos(categoria.id)}
                                </span>
                            </li>
                        ))}
                    </ul>
                </aside>

                <section className="produtos-lista">
                    {carregando ? (
                        <p className="catalogo-vazio">Carregando produtos...</p>
                    ) : produtosFiltrados.length > 0 ? (
                        produtosFiltrados.map((produto) => (
                            <div className="produto-card" key={produto.id}>
                                <div className="produto-img-container">
                                    <Link
                                        to={produto.linkVerMais}
                                        state={{ origem: origemNavegacao }}
                                    >
                                        <img src={produto.img} alt={produto.nome} className="produto-img" />
                                    </Link>
                                </div>
                                <div className="produto-info">
                                    <h3>{produto.nome}</h3>
                                    <p>
                                        {produto.desc?.split('\n').map((linha, index) => (
                                            <span key={index}>
                                                {linha}
                                                <br />
                                            </span>
                                        ))}
                                    </p>
                                    <div className="produto-botoes">
                                        <Link
                                            to={produto.linkVerMais}
                                            state={{ origem: origemNavegacao }}
                                            className="btn-ver-mais"
                                        >
                                            Ver mais
                                        </Link>
                                        <a
                                            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                                                `Olá, gostaria de informações sobre ${produto.nome}.`
                                            )}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-compre-aqui"
                                        >
                                            Compre aqui
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="catalogo-vazio">Nenhum produto encontrado nesta categoria.</p>
                    )}
                </section>
            </div>
        </main>
    );
}