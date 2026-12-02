import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../css/components/pesquisa.css';

// Endereço-base da API Django.
const API_URL = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api").replace(/\/+$/, "");
const API_ORIGIN = API_URL.replace(/\/api\/?$/, "");

const extrairLista = (dados) => dados.results ?? dados;

// Converte caminhos relativos vindos do Django (ex.: /media/...) em URLs completas
function resolverImagem(caminho) {
    if (!caminho) return null;
    if (/^(https?:\/\/|data:|blob:)/i.test(caminho)) return caminho;
    return `${API_ORIGIN}/${String(caminho).replace(/^\/+/, "")}`;
}

export default function BarraPesquisaSidebar({ isOpen, onClose }) {
    const [termoPesquisa, setTermoPesquisa] = useState('');
    const [produtos, setProdutos] = useState([]);
    const inputRef = useRef(null);

    // Busca os produtos pela API Django assim que o componente é montado
    useEffect(() => {
        let ativo = true;

        async function buscarProdutosParaPesquisa() {
            try {
                const resposta = await fetch(`${API_URL}/produtos/`);
                if (!resposta.ok) return;

                const dadosDoBanco = await resposta.json();
                if (!ativo) return;

                const listaProdutos = extrairLista(dadosDoBanco).filter(
                    (item) => item.ativo !== false
                );

                // Usa a mesma lógica de imagem do catálogo (Produtos.jsx)
                const produtosAdaptados = listaProdutos.map((item) => {
                    const imagemPrincipal =
                        item.imagens?.find((imagem) => imagem.imagem_principal) ||
                        item.imagens?.[0];

                    const imagemUrl =
                        resolverImagem(imagemPrincipal?.arquivo) ||
                        resolverImagem(imagemPrincipal?.url_imagem) ||
                        'https://via.placeholder.com/150x150?text=Sem+Imagem';

                    return {
                        id: item.id,
                        nome: item.nome,
                        desc1: `${item.categoria_nome || `Categoria ${item.categoria}`} ${item.descricao || ''}`,
                        img: imagemUrl,
                    };
                });

                setProdutos(produtosAdaptados);
            } catch (erro) {
                console.error("Erro ao buscar produtos para pesquisa:", erro);
            }
        }

        buscarProdutosParaPesquisa();

        return () => {
            ativo = false;
        };
    }, []);

    // Quando a barra abrir, focar automaticamente no input
    useEffect(() => {
        if (isOpen && inputRef.current) {
            setTimeout(() => {
                inputRef.current.focus();
            }, 300);
        }
    }, [isOpen]);

    // Lógica de Filtragem: só exibe resultados se houver texto digitado
    const produtosFiltrados = termoPesquisa.trim() === ''
        ? []
        : produtos.filter((produto) =>
            produto.nome.toLowerCase().includes(termoPesquisa.toLowerCase()) ||
            produto.desc1.toLowerCase().includes(termoPesquisa.toLowerCase())
        );

    const limparEFechar = () => {
        setTermoPesquisa('');
        onClose();
    };

    return (
        <>
            {/* Overlay para fechar se clicar fora */}
            <div
                className={`pesquisa-overlay ${isOpen ? 'aberta' : ''}`}
                onClick={limparEFechar}
            ></div>

            {/* Gaveta Lateral */}
            <aside className={`pesquisa-drawer ${isOpen ? 'aberta' : ''}`}>

                {/* 1. INPUT DE BUSCA E CABEÇALHO */}
                <div className="pesquisa-input-container">
                    <div className="pesquisa-input-wrapper">
                        <svg className="icone-busca-interna" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" width="24px" fill="currentColor">
                            <path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" />
                        </svg>

                        <input
                            ref={inputRef}
                            type="text"
                            className="pesquisa-input"
                            placeholder="O que está buscando?"
                            value={termoPesquisa}
                            onChange={(e) => setTermoPesquisa(e.target.value)}
                        />

                        {termoPesquisa && (
                            <button className="btn-limpar-pesquisa" onClick={() => setTermoPesquisa('')}>
                                ✕
                            </button>
                        )}
                    </div>

                    <button className="btn-fechar-pesquisa" onClick={limparEFechar}>
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z" />
                        </svg>
                    </button>
                </div>

                {/* EXIBIÇÃO DOS RESULTADOS */}
                <div className="pesquisa-resultados">
                    {termoPesquisa.trim() !== '' && produtosFiltrados.length === 0 && (
                        <p className="pesquisa-vazia">Nenhum produto encontrado para "{termoPesquisa}".</p>
                    )}

                    {produtosFiltrados.map((produto) => (
                        <Link
                            to={`/produto/${produto.id}`}
                            className="pesquisa-resultado-item"
                            key={produto.id}
                            onClick={limparEFechar}
                        >
                            <img src={produto.img} alt={produto.nome} className="pesquisa-item-img" />

                            <div className="pesquisa-item-info">
                                <h4 className="pesquisa-item-titulo">{produto.nome}</h4>
                                <p className="pesquisa-item-preco">Ver detalhes</p>
                            </div>

                            <svg className="seta-acessar" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M10 6L8.59 7.41L13.17 12l-4.58 4.59L10 18l6-6l-6-6z" />
                            </svg>
                        </Link>
                    ))}
                </div>

            </aside>
        </>
    );
}
