import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Correção dos ícones padrão do Leaflet no React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const listaDepoimentos = [
    {
        id: 1,
        nome: "Juliana Costa",
        empresa: "VEW Tech & Acessórios",
        redesocial: "@vew_tech_loja",
        img: "img/foto_de_perfil_ilustrativa_01.jpg",
        titulo: "Produtos excelentes e atendimento impecavel!",
        texto: "Fiz as canecas para o fim de ano da minha loja e ficaram perfeitas. A impressão é muito nítida e o brilho da cerâmica é incrível. Recomendo demais!"
    },
    {
        id: 2,
        nome: "Marcos Silva",
        empresa: "MS Presentes",
        redesocial: "@ms_presentes",
        img: "img/foto_de_perfil_ilustrativa_02.jpg",
        titulo: "Agilidade e qualidade surpreendentes!",
        texto: "Atendimento rápido e produtos excelentes. Me surpreendeu pela qualidade e pelo prazo de entrega antecipado."
    },
    {
        id: 3,
        nome: "Ana Paula",
        empresa: "AP Gifts",
        redesocial: "@ap_gifts",
        img: "img/foto_de_perfil_ilustrativa_03.jpg",
        titulo: "Estampas lindas e cores vivas!",
        texto: "As estampas ficaram lindas! O suporte me ajudou muito na escolha das cores. Vou comprar sempre."
    }
];

const iconesComoFunciona = {
    busca: 'M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
    carrinho: 'M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 20 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z',
    enviar: 'M2.01 21 23 12 2.01 3 2 10l15 2-15 2z',
    whatsapp: 'M12.05 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.38A9.9 9.9 0 1 0 12.05 2zm0 1.8a8.1 8.1 0 1 1-4.2 15.04l-.3-.18-3.1.82.83-3.03-.2-.31A8.1 8.1 0 0 1 12.05 3.8zM8.9 7.6c-.2 0-.5.07-.76.35-.26.28-1 .98-1 2.4s1.03 2.78 1.17 2.97c.14.2 2 3.07 4.85 4.3 2.4 1.03 2.9.83 3.42.78.52-.05 1.68-.69 1.92-1.35.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.33-.29-.14-1.68-.83-1.94-.93-.26-.1-.45-.14-.64.14-.19.29-.74.93-.9 1.12-.17.19-.33.21-.62.07-.29-.14-1.2-.44-2.29-1.41-.85-.75-1.42-1.68-1.58-1.96-.17-.29-.02-.44.12-.58.13-.13.29-.33.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.64-1.55-.88-2.12-.23-.56-.47-.48-.64-.49z',
    info: 'M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z',
};

const passosComoFunciona = [
    { titulo: 'Escolha os produtos', icone: 'busca', texto: 'Navegue pela vitrine e veja tamanhos, cores e detalhes de cada item.' },
    { titulo: 'Monte seu carrinho', icone: 'carrinho', texto: 'Adicione tudo o que você quer pedir. Dá para remover itens quando quiser.' },
    { titulo: 'Envie o resumo', icone: 'enviar', texto: 'Clique em Finalizar pedido e envie o resumo para o WhatsApp da loja.' },
    { titulo: 'Finalize com a loja', icone: 'whatsapp', texto: 'Lá você combina a arte da estampa e os detalhes finais do pedido com a gente.' },
];

function Icone({ nome, tamanho = 26 }) {
    return (
        <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={iconesComoFunciona[nome]} />
        </svg>
    );
}

export default function Home() {
    const [mostrarTopo, setMostrarTopo] = useState(false);
    const [produtosDestaque, setProdutosDestaque] = useState([]);
    const mapRef = useRef(null);

    // Efeito para buscar os produtos de destaque da API
    useEffect(() => {
        async function buscarDestaques() {
            try {
                const API_URL = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api").replace(/\/+$/, "");
                const resposta = await fetch(`${API_URL}/produtos/`);
                if (!resposta.ok) return;

                const dados = await resposta.json();
                const produtos = dados.results ?? dados;

                // Usa os produtos marcados como destaque.
                // Se nenhum estiver marcado, mostra os 4 primeiros (a seção não fica vazia).
                const marcados = produtos.filter((p) => p.destaque);
                const escolhidos = (marcados.length > 0 ? marcados : produtos).slice(0, 4);

                const destaquesAdaptados = escolhidos.map((item) => {
                    // Foto principal (ou a primeira). Foto enviada pelo painel vem em "arquivo".
                    const img = item.imagens?.find((i) => i.imagem_principal) || item.imagens?.[0];
                    const imagemUrl = img?.arquivo || img?.url_imagem
                        || 'https://via.placeholder.com/300x300?text=Sem+Imagem';

                    return {
                        id: item.id,
                        nome: item.nome,
                        desc1: item.categoria_nome || `Categoria ${item.categoria}`,
                        desc2: item.descricao || 'Varejo e Atacado.',
                        img: imagemUrl,
                        alt: item.nome,
                        linkVerMais: `/produto/${item.id}`,
                        msgWhats: `Olá, gostaria de informações sobre ${item.nome}.`,
                    };
                });

                setProdutosDestaque(destaquesAdaptados);
            } catch (erro) {
                console.error("Erro ao buscar destaques:", erro);
            }
        }

        buscarDestaques();
    }, []);

    // Efeito para o botão de scroll
    useEffect(() => {
        const lidarComScroll = () => {
            if (window.scrollY > 300) {
                setMostrarTopo(true);
            } else {
                setMostrarTopo(false);
            }
        };

        window.addEventListener('scroll', lidarComScroll);
        return () => window.removeEventListener('scroll', lidarComScroll);
    }, []);

    // Efeito para o Mapa Leaflet
    useEffect(() => {
        const mapaContainer = document.getElementById('mapa-root');

        if (mapaContainer && !mapRef.current) {
            const coordenadas = [-15.8711, -47.9686];
            const map = L.map('mapa-root').setView(coordenadas, 16);

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap',
            }).addTo(map);

            L.marker(coordenadas)
                .addTo(map)
                .bindPopup('<b>Central da Estampa</b><br>Av. Central, 227a - Núcleo Bandeirante')
                .openPopup();

            mapRef.current = map;
        }

        return () => {
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }
        };
    }, []);

    // Estado do carrossel
    const [slideAtual, setSlideAtual] = useState(0);

    const proximoSlide = () => {
        setSlideAtual((atual) => (atual === listaDepoimentos.length - 1 ? 0 : atual + 1));
    };

    const slideAnterior = () => {
        setSlideAtual((atual) => (atual === 0 ? listaDepoimentos.length - 1 : atual - 1));
    };

    return (
        <main>
            {/* SEÇÃO INÍCIO */}
            <section id="inicio">
                <img
                    src="img/banner_central_da_estampa.png"
                    alt="Banner Central da Estampa"
                    id="banner-inicio"
                />
            </section>

            {/* SEÇÃO COMO FUNCIONA */}
            <section className="como-funciona" aria-labelledby="titulo-como-funciona">
                <div className="como-funciona__intro">
                    <h1 className=" homepage-title destaques-title">COMO FUNCIONA</h1>
                    <p>Nosso site é a vitrine da loja. Você escolhe o que quer e envia o pedido direto para a gente.</p>
                </div>

                <ol className="como-funciona__passos">
                    {passosComoFunciona.map((passo, i) => (
                        <li className="como-funciona__passo" key={passo.titulo}>
                            <div className="como-funciona__passo-topo">
                                <span className="como-funciona__numero">{i + 1}</span>
                                <Icone nome={passo.icone} />
                            </div>
                            <h3>{passo.titulo}</h3>
                            <p>{passo.texto}</p>
                        </li>
                    ))}
                </ol>

                <p className="como-funciona__aviso">
                    <Icone nome="info" tamanho={24} />
                    <span><strong>Aqui você não paga nada.</strong> A compra é finalizada pelo WhatsApp, direto com a loja.</span>
                </p>
            </section>

            {/* SEÇÃO DESTAQUES */}
            <section id="destaques">
                <h1 className="homepage-title destaques-title">DESTAQUES</h1>
                <p className="destaques-p">
                    Confira os produtos favoritos dos nossos clientes. Da confecção de uniformes corporativos a brindes
                    personalizados, garantimos a melhor malha e acabamento para impulsionar a sua marca.
                </p>

                <div className="produtos-cards-container">
                    {produtosDestaque.map((produto) => (
                        <div className="produtos-card" key={produto.id}>
                            <img src={produto.img} alt={produto.alt} className="produtos-img" />
                            <div className="produtos-text">
                                <h2 className="produtos-h2">{produto.nome}</h2>
                                <p className="produtos-p">{produto.desc1}</p>
                                <p className="produtos-p">{produto.desc2}</p>
                            </div>
                            <div className="produtos-botoes">
                                <Link to={produto.linkVerMais} className="a-produtos a-ver-mais">
                                    Ver mais
                                </Link>
                                <a
                                    href={`https://wa.me/5561993401162?text=${encodeURIComponent(produto.msgWhats)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="a-produtos a-whatsapp"
                                >
                                    Comprar pelo Whatsapp
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* SEÇÃO CLIENTES */}
            <section id="clientes">
                <div className="clientes-layout">
                    {/* Texto lateral */}
                    <div className="clientes-text">
                        <h1 className="homepage-title clientes-title">
                            CONFIANÇA QUE<br />TAMBÉM SE ESTAMPA.
                        </h1>
                        <p className="clientes-p">
                            Confiança estampada em cada detalhe. A satisfação de nossos clientes é a nossa maior
                            garantia. Veja o que dizem sobre nossa agilidade e acabamento
                        </p>
                    </div>

                    {/* Carrossel Interativo */}
                    <div className="carrossel-wrapper">
                        <button className="seta-carrossel" onClick={slideAnterior} aria-label="Anterior">
                            <svg viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" /></svg>
                        </button>

                        <div className="carrossel-container">
                            <div className="janela-visivel">
                                <div
                                    className="slides-track"
                                    style={{ transform: `translateX(-${slideAtual * 100}%)`, transition: 'transform 0.5s ease-in-out', display: 'flex' }}
                                >
                                    {listaDepoimentos.map((depoimento) => (
                                        <div className="slide" key={depoimento.id}>
                                            <article className="cliente-card">
                                                <div className="cliente-estrelas">★★★★★</div>
                                                <div className="cliente-card-body">
                                                    <span className="cliente-aspas">❝</span>
                                                    <div className="cliente-texto-box">
                                                        <h4 className="cliente-titulo">{depoimento.titulo}</h4>
                                                        <p className="depoimento-texto">{depoimento.texto}</p>
                                                        <div className="cliente-perfil">
                                                            <img src={depoimento.img} alt={`Foto de ${depoimento.nome}`} />
                                                            <div className="cliente-dados">
                                                                <strong>{depoimento.nome}</strong>
                                                                <span>{depoimento.empresa} | {depoimento.redesocial}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </article>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="navegacao-bolinhas">
                                {listaDepoimentos.map((_, index) => (
                                    <button
                                        key={index}
                                        className={`bolinha ${slideAtual === index ? 'ativa' : ''}`}
                                        onClick={() => setSlideAtual(index)}
                                        aria-label={`Slide ${index + 1}`}
                                    ></button>
                                ))}
                            </div>
                        </div>

                        <button className="seta-carrossel" onClick={proximoSlide} aria-label="Próximo">
                            <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" /></svg>
                        </button>
                    </div>
                </div>
            </section>

            {/* SEÇÃO FAQ */}
            <section id="faq">
                <h1 className="homepage-title faq-title">PERGUNTAS FREQUENTES</h1>

                <div className="faq-grid">
                    <details className="faq-item" open>
                        <summary className="faq-pergunta pergunta-style">
                            Qual a quantidade mínima para pedido?
                            <svg className="faq-seta" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path d="M12 15.5l-6-6 1.41-1.41L12 12.67l4.59-4.58L18 9.5z" /></svg>
                        </summary>
                        <div className="faq-resposta">
                            <p className="faq-p">
                                Para Silk-Screen (uniformes) o mínimo são 20 unidades. Para sublimação e presentes, não temos pedido
                                mínimo!
                            </p>
                        </div>
                    </details>

                    <details className="faq-item">
                        <summary className="faq-pergunta pergunta-style">
                            Vocês cobram pela criação da arte?
                            <svg className="faq-seta" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path d="M12 15.5l-6-6 1.41-1.41L12 12.67l4.59-4.58L18 9.5z" /></svg>
                        </summary>
                        <div className="faq-resposta">
                            <p className="faq-p">Não! A criação da arte é totalmente gratuita para pedidos fechados.</p>
                        </div>
                    </details>

                    <details className="faq-item">
                        <summary className="faq-pergunta pergunta-style">
                            Qual o prazo de entrega?
                            <svg className="faq-seta" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path d="M12 15.5l-6-6 1.41-1.41L12 12.67l4.59-4.58L18 9.5z" /></svg>
                        </summary>
                        <div className="faq-resposta">
                            <p className="faq-p">Nosso prazo médio de produção é de 15 a 25 dias úteis após a aprovação da arte.</p>
                        </div>
                    </details>

                    <details className="faq-item">
                        <summary className="faq-pergunta pergunta-style">
                            Como faço para comprar?
                            <svg className="faq-seta" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path d="M12 15.5l-6-6 1.41-1.41L12 12.67l4.59-4.58L18 9.5z" /></svg>
                        </summary>
                        <div className="faq-resposta">
                            <p className="faq-p">
                                É simples: monte seu carrinho aqui no site e finalize o pedido no WhatsApp. Lá, acertamos os detalhes da
                                estampa com você.
                            </p>
                        </div>
                    </details>
                </div>
            </section>

            {/* SEÇÃO INFORMAÇÕES E MAPA */}
            <section id="informacoes">
                <div className="informacoes-wrapper">

                    {/* Bloco 1: Logo e Texto */}
                    <div className="loc-desc-logo">
                        <img src="img/logo_central_da_estampa.jpg" alt="Logo Central da Estampa" className="info-logo-img" />
                        <p className="localizacao-p">
                            Especialistas em estamparia e camisaria no Núcleo Bandeirante. Impulsionando marcas com
                            qualidade desde 2022.
                        </p>
                        <div className="redes-sociais-info">
                            <a href="https://wa.me/5561993401162" target="_blank" rel="noopener noreferrer" className="social-icon-circle" aria-label="WhatsApp">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.571-.012c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>
                            </a>
                            <a href="https://www.facebook.com/profile.php?id=61578254300484&locale=pt_BR" target="_blank" rel="noopener noreferrer" className="social-icon-circle" aria-label="Facebook">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12c0-5.523-4.477-10-10-10z" /></svg>
                            </a>
                            <a href="https://www.instagram.com/central_das_estampas/" target="_blank" rel="noopener noreferrer" className="social-icon-circle" aria-label="Instagram">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" /></svg>
                            </a>
                        </div>
                    </div>

                    {/* Bloco 2: Itens de Contato */}
                    <div className="info-dados-coluna">
                        <div className="info-item">
                            <svg xmlns="http://www.w3.org/2000/svg" className="info-icon" viewBox="0 -960 960 960">
                                <path d="M480-480q33 0 56.5-23.5T560-560q0-33-23.5-56.5T480-640q-33 0-56.5 23.5T400-560q0 33 23.5 56.5T480-480Zm0 294q122-112 181-203.5T720-552q0-109-69.5-178.5T480-800q-101 0-170.5 69.5T240-552q0 71 59 162.5T480-186Zm0 106Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552q0 100-79.5 217.5T480-80Zm0-480Z" />
                            </svg>
                            <p className="info-p">Mercado do Núcleo Bandeirante Piso inferior Box 70/72, Brasília - DF, 7071500</p>
                        </div>

                        <div className="info-item">
                            <svg xmlns="http://www.w3.org/2000/svg" className="info-icon" viewBox="0 -960 960 960">
                                <path d="m612-292 56-56-148-148v-184h-80v216l172 172ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-400Zm0 320q133 0 226.5-93.5T800-480q0-133-93.5-226.5T480-800q-133 0-226.5 93.5T160-480q0 133 93.5 226.5T480-160Z" />
                            </svg>
                            <p className="info-p">Segunda a Sexta das 09:30 - 17:30</p>
                        </div>

                        <div className="info-item">
                            <svg className="info-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960">
                                <path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm320-280L160-640v400h640v-400L480-440Zm0-80 320-200H160l320 200ZM160-640v-80 480-400Z" />
                            </svg>
                            <a href="mailto:estampacentral@gmail.com" className="info-p">estampacentral@gmail.com</a>
                        </div>
                    </div>

                    {/* Bloco 3: Mapa */}
                    <div id="mapa-root"></div>
                </div>
            </section>

            {/* BOTÕES FLUTUANTES (WhatsApp fixo e Seta que aparece ao rolar a página) */}
            <div className="botoes-flutuantes">
                <a
                    href="https://wa.me/5561993401162?text=Olá,%20gostaria%20de%20um%20orçamento."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-flutuante btn-whats"
                    aria-label="Falar no WhatsApp"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.571-.012c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>
                </a>

                {mostrarTopo && (
                    <button
                        className="btn-flutuante btn-topo"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        aria-label="Voltar ao topo"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M440-160v-487L216-423l-56-57 320-320 320 320-56 57-224-224v487h-80Z" /></svg>
                    </button>
                )}
            </div>
        </main>
    );
}