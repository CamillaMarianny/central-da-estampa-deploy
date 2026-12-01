import { useState, useEffect } from 'react';
import '../css/pages/produtos.css';
import { Link } from 'react-router-dom';
// Endereço-base da API Django.
const API_URL = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api").replace(/\/+$/, "");

const categoriasDisponiveis = [
    'Todas as categorias',
    'Azulejo de Mesa',
    'Bloco de Notas',
    'Bolsa Mochila',
    'Caneca',
    'Camisas',
    'Ecobag',
    'Placa de Mesa MDF',
];

export default function Produtos() {
    const [produtos, setProdutos] = useState([]);
    const [categoriaAtual, setCategoriaAtual] = useState('Todas as categorias');
    const [dropdownAberto, setDropdownAberto] = useState(false);

    useEffect(() => {
        async function buscarProdutos() {
            try {
                // Faz a chamada para a API Node.js
                const resposta = await fetch(`${API_URL}/produtos/`);
                if (!resposta.ok) return;

                const dadosDoBanco = await resposta.json();

                // Transforma o JSON do banco no formato que o seu visual espera
            const produtosAdaptados = dadosDoBanco.map(item => {
                const imagemPrincipal =
                item.imagens?.find(imagem => imagem.imagem_principal)
                || item.imagens?.[0];

                const imagemUrl = imagemPrincipal
                  ? (imagemPrincipal.arquivo || imagemPrincipal.url_imagem)
                    : 'https://via.placeholder.com/300x300?text=Sem+Imagem';

                return {
                    id: item.id,
                    nome: item.nome,
                    categoria: item.categoria_nome || `Categoria ${item.categoria}`,
                    desc: item.descricao || '',
                    img: imagemUrl,
                    linkVerMais: `/produto/${item.id}`,
                };
            });
                setProdutos(produtosAdaptados);
            } catch (erro) {
                console.error("Erro ao buscar os produtos:", erro);
            }
        }

        buscarProdutos();
    }, []);

    const produtosFiltrados = produtos.filter((produto) => {
        if (categoriaAtual === 'Todas as categorias') return true;
        return produto.categoria === categoriaAtual;
    });

    return (
        <main className="catalogo-main">
            <h1 className="catalogo-title">PRODUTOS</h1>
            <p className="catalogo-subtitle">
                Encontre a base ideal para a sua ideia. Navegue pelos nossos<br />
                produtos prontos para personalização e dê vida à sua arte.
            </p>

            <div className="catalogo-container">
                {/* Menu lateral de Categorias (Ou Dropdown no Mobile) */}
                <aside className="filtro-card">
                    <div
                        className="filtro-header"
                        onClick={() => setDropdownAberto(!dropdownAberto)}
                    >
                        <div className="filtro-header-left">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="#010B40">
                                <path d="M3 4c0-.55.45-1 1-1h16c.55 0 1 .45 1 1v2c0 .28-.11.53-.29.71L15 12.41V20c0 .55-.45 1-1 1h-4c-.55 0-1-.45-1-1v-7.59L3.29 6.71C3.11 6.53 3 6.28 3 6V4z" />
                            </svg>
                            <h2>{categoriaAtual === 'Todas as categorias' ? 'Filtro' : categoriaAtual}</h2>
                        </div>
                        {/* Ícone de seta que aparece apenas no celular */}
                        <svg
                            className={`seta-dropdown ${dropdownAberto ? 'aberto' : ''}`}
                            xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="#010B40"
                        >
                            <path d="M7 10l5 5 5-5z" />
                        </svg>
                    </div>

                    <ul className={`filtro-lista ${dropdownAberto ? 'mostrar-mobile' : ''}`}>
                        {categoriasDisponiveis.map((categoria) => (
                            <li
                                key={categoria}
                                className={categoriaAtual === categoria ? 'ativo' : ''}
                                onClick={() => {
                                    setCategoriaAtual(categoria);
                                    setDropdownAberto(false); // Fecha o dropdown ao clicar
                                }}
                            >
                                {/* Usa um 'radio button' falso visual para ficar igual ao seu print  VERIFICAR ESSA PARTE*/}
                                <div className="radio-falso">
                                    {categoriaAtual === categoria && <div className="radio-marcado"></div>}
                                </div>
                                {categoria}
                            </li>
                        ))}
                    </ul>
                </aside>

                <section className="produtos-lista">
                    {produtosFiltrados.length > 0 ? (
                        produtosFiltrados.map((produto) => (
                            <div className="produto-card" key={produto.id}>
                                <div className="produto-img-container">
                                    {produto.linkVerMais !== '#' ? (
                                        <Link to={produto.linkVerMais}>
                                            <img src={produto.img} alt={produto.nome} className="produto-img" />
                                        </Link>
                                    ) : (
                                        <img src={produto.img} alt={produto.nome} className="produto-img" />
                                    )}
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
                                        {produto.linkVerMais !== '#' ? (
                                            <Link to={produto.linkVerMais} className="btn-ver-mais">Ver mais</Link>
                                        ) : (
                                            <a href="#" className="btn-ver-mais">Ver mais</a>
                                        )}
                                        <a href={`https://wa.me/5561993401162?text=Olá,%20gostaria%20de%20informações%20sobre%20${encodeURIComponent(produto.nome)}.`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-compre-aqui">
                                            Compre aqui
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>Nenhum produto encontrado nesta categoria.</p>
                    )}
                </section>
            </div>
        </main>
    );
}