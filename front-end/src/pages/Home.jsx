import { useEffect } from 'react';
import L from 'leaflet';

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
    useEffect(() => {
        const mapaContainer = document.getElementById('mapa-root');
        if (mapaContainer && !mapaContainer._leaflet_id) {
            const coordenadas = [-15.8711, -47.9686];
            const map = L.map('mapa-root').setView(coordenadas, 16);

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap',
            }).addTo(map);

            L.marker(coordenadas)
                .addTo(map)
                .bindPopup('<b>Central da Estampa</b><br>Av. Central, 227a - Núcleo Bandeirante')
                .openPopup();
        }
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

            <section id="informacoes">
                <div className="informacoes-wrapper">
                    {/* Logo e Descrição */}
                    <div className="loc-desc-logo">
                        <div id="img-info-logo">
                            <img src="/img/logo_central_da_estampa-v02.jpg" alt="Logo Central da Estampa" id="info-logo" />
                        </div>
                        <p className="localizacao-p">
                            Especialistas em estamparia e camisaria no Núcleo Bandeirante. Impulsionando marcas com qualidade desde 2022.
                        </p>
                    </div>

                    {/* Informações de Contato */}
                    <div className="info-section">
                        <div className="info-card">
                            <div className="info-text">
                                <svg xmlns="http://www.w3.org/2000/svg" className="info-icon localizacao-icon" viewBox="0 -960 960 960">
                                    <path d="M480-480q33 0 56.5-23.5T560-560q0-33-23.5-56.5T480-640q-33 0-56.5 23.5T400-560q0 33 23.5 56.5T480-480Zm0 294q122-112 181-203.5T720-552q0-109-69.5-178.5T480-800q-101 0-170.5 69.5T240-552q0 71 59 162.5T480-186Zm0 106Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552q0 100-79.5 217.5T480-80Zm0-480Z" />
                                </svg>
                                <p className="info-p">Av. Central, 227a, 05 - Núcleo Bandeirante, Brasília - DF, 71715-070</p>
                            </div>
                        </div>

                        <div className="info-card">
                            <div className="info-text">
                                <svg xmlns="http://www.w3.org/2000/svg" className="info-icon horario-icon" viewBox="0 -960 960 960">
                                    <path d="m612-292 56-56-148-148v-184h-80v216l172 172ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-400Zm0 320q133 0 226.5-93.5T800-480q0-133-93.5-226.5T480-800q-133 0-226.5 93.5T160-480q0 133 93.5 226.5T480-160Z" />
                                </svg>
                                <p className="info-p">Segunda a Sexta das 09:30 - 17:30</p>
                            </div>
                        </div>

                        <div className="info-card">
                            <div className="info-text">
                                <svg className="info-icon gmail-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960">
                                    <path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm320-280L160-640v400h640v-400L480-440Zm0-80 320-200H160l320 200ZM160-640v-80 480-400Z" />
                                </svg>
                                <a href="mailto:estampasantos@gmail.com" target="_blank" rel="noopener noreferrer" className="info-p">
                                    estampasantos@gmail.com
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Mapa Leaflet */}
                    <div id="mapa-root"></div>
                </div>
            </section>
        </main>
    );
}