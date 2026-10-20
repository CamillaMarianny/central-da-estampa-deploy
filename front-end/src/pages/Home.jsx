import { useEffect, useState, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css'; // <-- ESSENCIAL: Importa o estilo do mapa para ele aparecer -->

// Correção do ícone de marcador do Leaflet que costuma quebrar no React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const produtosDestaque = [
    {
        id: 1,
        nome: 'Camisa Manga Curta',
        desc1: 'Malha fria anti-pilling.',
        desc2: 'Varejo e Atacado.',
        img: 'img/produto_camisa_manga_curta_ilustrativa_01.jpg',
        alt: 'Camisa manga curta básica',
        linkVerMais: '#',
        msgWhats: 'Olá, gostaria de informações sobre a camiseta manga curta.',
    },
    {
        id: 2,
        nome: 'Camisa Gola Polo',
        desc1: 'Elegância e durabilidade.',
        desc2: 'Varejo e Atacado.',
        img: 'img/produto_camisa_gola_polo_ilustrativa_01.jpg',
        alt: 'Camisa gola polo preta',
        linkVerMais: '#',
        msgWhats: 'Olá, gostaria de informações sobre a camisa gola polo.',
    },
    {
        id: 3,
        nome: 'Ecobag',
        desc1: 'Tecido acetinado 25x35.',
        desc2: 'Mínimo 10 unidades.',
        img: 'img/produto_ecobag_ilustrativa_01.jpg',
        alt: 'Ecobag',
        linkVerMais: '#',
        msgWhats: 'Olá, gostaria de informações sobre a ecobag.',
    },
    {
        id: 4,
        nome: 'Caneca',
        desc1: 'Porcelana premium 325ml.',
        desc2: 'Varejo e Atacado.',
        img: 'img/produto_caneca_ilustrativa_01.jpg',
        alt: 'Caneca branca.',
        linkVerMais: '#',
        msgWhats: 'Olá, gostaria de informações sobre a caneca.',
    },
    {
        id: 5,
        nome: 'Placa de Mesa MDF',
        desc1: 'Para QR Code.',
        desc2: 'Varejo e Atacado.',
        img: 'img/produto_placa_de_mesa_mdf_ilustrativa_01.jpg',
        alt: 'Placa de mesa MDF branca.',
        linkVerMais: '#',
        msgWhats: 'Olá, gostaria de informações sobre a placa de mesa MDF.',
    },
];

export default function Home() {
    // Controla a visibilidade do botão de voltar ao topo
    const [mostrarTopo, setMostrarTopo] = useState(false);

    // Ref para garantir que o mapa não seja renderizado duas vezes no React
    const mapRef = useRef(null);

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

    // Efeito exclusivo para o Mapa Leaflet
    useEffect(() => {
        const mapaContainer = document.getElementById('mapa-root');

        // Só inicializa se o container existir e o mapa ainda NÃO estiver inicializado na Ref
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

            // Salva a instância do mapa na referência
            mapRef.current = map;
        }

        // Função de limpeza: destrói o mapa ao sair da página (Resolve bugs do React Strict Mode)
        return () => {
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }
        };
    }, []);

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
                                <a href={produto.linkVerMais} className="a-produtos a-ver-mais">
                                    Ver mais
                                </a>
                                <a
                                    href={`https://wa.me/5561993401162?text=${encodeURIComponent(produto.msgWhats)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="a-produtos a-whatsapp"
                                >
                                    Comprar pelo Whatsap
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* SEÇÃO CLIENTES */}
            <section id="clientes">
                <h1 className="homepage-title clientes-title">CLIENTES</h1>
                <div className="clientes-container">
                    <div className="clientes-text">
                        <p className="clientes-p">
                            Confiança estampada em cada detalhe. A satisfação de nossos clientes é a nossa maior garantia. Veja o que
                            dizem sobre nossa agilidade e acabamento
                        </p>
                    </div>
                    <div className="carrossel-container">
                        <input type="radio" name="grupo-radio" id="radio01" defaultChecked />
                        <input type="radio" name="grupo-radio" id="radio02" />
                        <input type="radio" name="grupo-radio" id="radio03" />

                        <div className="janela-visivel">
                            <div className="slides-track">
                                <div className="slide">
                                    <article className="cliente-card">
                                        <div className="cliente-info-header">
                                            <img src="img/foto_de_perfil_ilustrativa_01.jpg" alt="Foto de Perfil Cliente - Juliana" />
                                            <div>
                                                <h3>Juliana Costa</h3>
                                                <span className="empresa">VEW Tech & Acessórios</span>
                                            </div>
                                        </div>
                                        <p className="depoimento">
                                            Fiz as canecas para o fim de ano da minha loja e ficaram perfeitas. A impressão é muito nítida e o
                                            brilho da cerâmica é incrível.
                                        </p>
                                        <p className="redesocial">@vew_tech_loja</p>
                                    </article>
                                </div>

                                <div className="slide">
                                    <article className="cliente-card">
                                        <div className="cliente-info-header">
                                            <img src="img/foto_de_perfil_ilustrativa_02.jpg" alt="Foto de Perfil Cliente - Marcos" />
                                            <div>
                                                <h3>Marcos Silva</h3>
                                                <span className="empresa">MS Presentes</span>
                                            </div>
                                        </div>
                                        <p className="depoimento">
                                            Atendimento rápido e produtos excelentes. Me surpreendeu pela qualidade e pelo prazo de entrega
                                            antecipado.
                                        </p>
                                        <p className="redesocial">@ms_presentes</p>
                                    </article>
                                </div>

                                <div className="slide">
                                    <article className="cliente-card">
                                        <div className="cliente-info-header">
                                            <img src="img/foto_de_perfil_ilustrativa_03.jpg" alt="Foto de Perfil Cliente - Ana" />
                                            <div>
                                                <h3>Ana Paula</h3>
                                                <span className="empresa">AP Gifts</span>
                                            </div>
                                        </div>
                                        <p className="depoimento">
                                            As estampas ficaram lindas! O suporte me ajudou muito na escolha das cores. Vou comprar sempre.
                                        </p>
                                        <p className="redesocial">@ap_gifts</p>
                                    </article>
                                </div>
                            </div>
                        </div>

                        <div className="navegacao-setas">
                            <div className="caso-slide01">
                                <label htmlFor="radio03" className="seta-prev">&#10094;</label>
                                <label htmlFor="radio02" className="seta-next">&#10095;</label>
                            </div>
                            <div className="caso-slide02">
                                <label htmlFor="radio01" className="seta-prev">&#10094;</label>
                                <label htmlFor="radio03" className="seta-next">&#10095;</label>
                            </div>
                            <div className="caso-slide03">
                                <label htmlFor="radio02" className="seta-prev">&#10094;</label>
                                <label htmlFor="radio01" className="seta-next">&#10095;</label>
                            </div>
                        </div>

                        <div className="navegacao-bolinhas">
                            <label htmlFor="radio01" className="bolinha"></label>
                            <label htmlFor="radio02" className="bolinha"></label>
                            <label htmlFor="radio03" className="bolinha"></label>
                        </div>
                    </div>
                </div>
            </section>

            {/* SEÇÃO FAQ */}
            <section id="faq">
                <h1 className="homepage-title faq-title">PERGUNTAS FREQUENTES</h1>
                <details className="faq-item">
                    <summary className="faq-pergunta pergunta-style">Qual a quantidade mínima para pedido?</summary>
                    <div className="faq-resposta">
                        <p className="faq-p">
                            Para Silk-Screen (uniformes) o mínimo são 20 unidades. Para sublimação e presentes, não temos pedido
                            mínimo!
                        </p>
                    </div>
                </details>
                <details className="faq-item">
                    <summary className="faq-pergunta pergunta-style">Qual o prazo de entrega?</summary>
                    <div className="faq-resposta">
                        <p className="faq-p">Nosso prazo médio de produção é de 15 a 25 dias úteis após a aprovação da arte.</p>
                    </div>
                </details>
                <details className="faq-item">
                    <summary className="faq-pergunta pergunta-style">Vocês cobram pela criação da arte?</summary>
                    <div className="faq-resposta">
                        <p className="faq-p">Não! A criação da arte é totalmente gratuita para pedidos fechados.</p>
                    </div>
                </details>
                <details className="faq-item">
                    <summary className="faq-pergunta pergunta-style">Como faço para comprar?</summary>
                    <div className="faq-resposta">
                        <p className="faq-p">
                            É simples: monte seu carrinho aqui no site e finalize o pedido no WhatsApp. Lá, acertamos os detalhes da
                            estampa com você.
                        </p>
                    </div>
                </details>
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