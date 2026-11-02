import { useState } from 'react';
import '../css/pages/produtos.css';
import { Link } from 'react-router-dom';

const listaProdutos = [
    {
        id: 1,
        nome: 'Azulejo de Mesa',
        categoria: 'Azulejo de Mesa',
        desc: 'Com suporte 15x15.\nVarejo e Atacado.',
        img: '/img/produto_azulejo_de_mesa_01.png',
        linkVerMais: '/produto/azulejo-de-mesa',
    },
    {
        id: 2,
        nome: 'Bloco de Notas',
        categoria: 'Bloco de Notas',
        desc: 'Capa Kraft e folhas\nautocolantes.\nVarejo e Atacado.',
        img: '/img/produto_bloco_de_notas_ilustrativa_01.png',
        linkVerMais: '/produto/bloco-de-notas',
    },
    {
        id: 3,
        nome: 'Bolsa mochila',
        categoria: 'Bolsa Mochila',
        desc: 'Malha Oxford resistente.\nMínimo: 45 unidades.',
        img: '/img/produto_bolsa_mochila_ilustrativa_01.jpg',
        linkVerMais: '/produto/bolsa-mochila',
    },
    {
        id: 4,
        nome: 'Caneca Branca',
        categoria: 'Caneca',
        desc: 'Porcelana premium 325ml.\nVarejo e Atacado.',
        img: '/img/produto_caneca_ilustrativa_01.jpg',
        linkVerMais: '/produto/caneca-branca',
    },
    {
        id: 5,
        nome: 'Camisa Gola Padre',
        categoria: 'Camisas',
        desc: 'Elegância moderna.\nVarejo e Atacado.',
        img: '/img/produto_camisa_gola_padre_ilustrativa_01.jpg',
        linkVerMais: '/produto/camisa-gola-padre',
    },
    {
        id: 6,
        nome: 'Camisa Gola Polo',
        categoria: 'Camisas',
        desc: 'Elegância e durabilidade.\nVarejo e Atacado.',
        img: '/img/produto_camisa_gola_polo_ilustrativa_01.jpg',
        linkVerMais: '/produto/camisa-gola-polo',
    },
    {
        id: 7,
        nome: 'Camisa Manga Curta',
        categoria: 'Camisas',
        desc: 'Malha fria anti-pilling.\nVarejo e Atacado.',
        img: '/img/produto_camisa_manga_curta_ilustrativa_01.jpg',
        linkVerMais: '/produto/camisa-manga-curta',
    },
    {
        id: 8,
        nome: 'Camisa Manga Longa',
        categoria: 'Camisas',
        desc: 'Proteção UV50 e secagem\nrápida.\nVarejo e Atacado.',
        img: '/img/produto_camisa_manga_longa_ilustrativa_01.jpg',
        linkVerMais: '/produto/camisa-manga-longa',
    },
    {
        id: 9,
        nome: 'Ecobag',
        categoria: 'Ecobag',
        desc: 'Tecido acetinado 25x35.\nMínimo: 10 unidades.',
        img: '/img/produto_ecobag_ilustrativa_01.jpg',
        linkVerMais: '/produto/ecobag',
    },
    {
        id: 10,
        nome: 'Placa de Mesa MDF',
        categoria: 'Placa de Mesa MDF',
        desc: 'Para QR Code.\nVarejo e Atacado.',
        img: '/img/produto_placa_de_mesa_mdf_ilustrativa_01.jpg',
        linkVerMais: '/produto/placa-de-mesa-mdf',
    },
];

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
    // Estado para armazenar qual categoria o usuário escolheu
    const [categoriaAtual, setCategoriaAtual] = useState('Todas as categorias');
    // Estado para abrir/fechar o menu dropdown no mobile
    const [dropdownAberto, setDropdownAberto] = useState(false);

    // Filtra os produtos com base na categoria escolhida
    const produtosFiltrados = listaProdutos.filter((produto) => {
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
                    {/* O header agora é clicável no celular para abrir o menu */}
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
                                {/* Usa um 'radio button' falso visual para ficar igual ao seu print */}
                                <div className="radio-falso">
                                    {categoriaAtual === categoria && <div className="radio-marcado"></div>}
                                </div>
                                {categoria}
                            </li>
                        ))}
                    </ul>
                </aside>

                {/* Lista de Produtos (Agora exibe apenas os filtrados) */}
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
                                        {produto.desc.split('\n').map((linha, index) => (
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