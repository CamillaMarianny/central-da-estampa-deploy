import { useState } from 'react';
import '../css/pages/portfolio.css';

// Categorias dos botões de filtro ("Todos" mostra tudo)
const categorias = ['Todos', 'Vestuário', 'Brindes', 'Acessórios'];

// Trabalhos do portfólio. Troque os textos e as imagens pelos reais.
// "imagem": use o caminho da sua pasta public (ex.: '/img/portfolio/camiseta-01.jpg')
//           ou uma imagem da pasta src/assets (com import).
const trabalhos = [
    { id: 1, titulo: 'TEXTO TEXTO', descricao: 'texto texto texto', categoria: 'Vestuário',   imagem: 'https://placehold.co/484x484' },
    { id: 2, titulo: 'TEXTO TEXTO', descricao: 'texto texto texto', categoria: 'Vestuário',   imagem: 'https://placehold.co/484x484' },
    { id: 3, titulo: 'TEXTO TEXTO', descricao: 'texto texto texto', categoria: 'Brindes',     imagem: 'https://placehold.co/484x484' },
    { id: 4, titulo: 'TEXTO TEXTO', descricao: 'texto texto texto', categoria: 'Brindes',     imagem: 'https://placehold.co/484x484' },
    { id: 5, titulo: 'TEXTO TEXTO', descricao: 'texto texto texto', categoria: 'Acessórios',  imagem: 'https://placehold.co/484x484' },
    { id: 6, titulo: 'TEXTO TEXTO', descricao: 'texto texto texto', categoria: 'Vestuário',   imagem: 'https://placehold.co/484x484' },
];

export default function Portfolio() {
    const [categoriaAtiva, setCategoriaAtiva] = useState('Todos');

    // Mostra só os trabalhos da categoria escolhida
    const trabalhosVisiveis = categoriaAtiva === 'Todos'
        ? trabalhos
        : trabalhos.filter((t) => t.categoria === categoriaAtiva);

    return (
        <main className="portfolio">
            {/* ===== Topo preto com a borda ondulada =====
                Atenção: NÃO use a tag <header> aqui. O CSS do seu site já estiliza <header>
                (é o menu do topo) e isso fazia esta faixa cobrir o menu. */}
            <div className="portfolio-topo">
                <h1 className="portfolio-titulo">NOSSO PORTFÓLIO</h1>
                <p className="portfolio-subtitulo">
                    Confira o nosso trabalho com as ideias dos nossos clientes.<br />
                    Lembre-se: Você cria, a Central estampa!
                </p>
            </div>

            {/* A onda é um desenho (SVG) feito a partir do seu design: estica para a largura da tela */}
            <svg className="portfolio-onda" viewBox="0 0 1920 94" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0,0 H1920 V47 C1914,49 1900,56 1890,59 C1880,62 1870,62 1860,63 C1850,64 1840,64 1830,64 C1820,64 1810,63 1800,60 C1790,57 1780,53 1770,48 C1760,43 1750,38 1740,32 C1730,26 1720,19 1710,14 C1700,9 1690,3 1680,1 C1670,-1 1660,1 1650,4 C1640,7 1630,14 1620,21 C1610,28 1600,39 1590,46 C1580,53 1570,59 1560,63 C1550,67 1540,69 1530,70 C1520,71 1510,72 1500,71 C1490,70 1480,68 1470,65 C1460,62 1450,56 1440,52 C1430,48 1420,42 1410,39 C1400,36 1390,33 1380,31 C1370,29 1360,28 1350,28 C1340,28 1330,28 1320,30 C1310,32 1300,35 1290,39 C1280,43 1270,48 1260,54 C1250,60 1240,67 1230,73 C1220,79 1210,86 1200,89 C1190,92 1180,94 1170,94 C1160,94 1150,91 1140,88 C1130,85 1120,80 1110,75 C1100,70 1090,63 1080,56 C1070,49 1060,42 1050,35 C1040,28 1030,21 1020,16 C1010,11 1000,7 990,4 C980,1 970,-0 960,0 C950,0 940,2 930,5 C920,8 910,13 900,20 C890,27 880,36 870,45 C860,54 850,64 840,71 C830,78 820,83 810,87 C800,91 790,92 780,93 C770,94 760,93 750,92 C740,91 730,89 720,85 C710,81 700,76 690,70 C680,64 670,57 660,51 C650,45 640,38 630,34 C620,30 610,26 600,24 C590,22 580,20 570,20 C560,20 550,21 540,23 C530,25 520,28 510,31 C500,34 490,40 480,44 C470,48 460,54 450,58 C440,62 430,67 420,69 C410,71 400,72 390,70 C380,68 370,65 360,60 C350,55 340,47 330,41 C320,35 310,28 300,25 C290,22 280,20 270,20 C260,20 250,20 240,22 C230,24 220,27 210,32 C200,37 190,44 180,50 C170,56 160,62 150,66 C140,70 130,74 120,76 C110,78 100,79 90,80 C80,81 70,80 60,80 C50,80 40,78 30,77 C20,76 5,72 0,71 Z" />
            </svg>

            {/* ===== Filtros ===== */}
            <div className="portfolio-filtros" role="group" aria-label="Filtrar por categoria">
                {categorias.map((categoria) => (
                    <button
                        key={categoria}
                        type="button"
                        className={`portfolio-filtro ${categoriaAtiva === categoria ? 'ativo' : ''}`}
                        aria-pressed={categoriaAtiva === categoria}
                        onClick={() => setCategoriaAtiva(categoria)}
                    >
                        {categoria}
                    </button>
                ))}
            </div>

            {/* ===== Galeria ===== */}
            {trabalhosVisiveis.length === 0 ? (
                <p className="portfolio-vazio">Ainda não temos trabalhos nesta categoria.</p>
            ) : (
                <div className="portfolio-galeria">
                    {trabalhosVisiveis.map((trabalho) => (
                        <article className="portfolio-card" key={trabalho.id}>
                            <img src={trabalho.imagem} alt={trabalho.titulo} className="portfolio-card-img" />

                            {/* Legenda: aparece ao passar o mouse (no celular fica sempre visível) */}
                            <div className="portfolio-card-legenda">
                                <h2 className="portfolio-card-titulo">{trabalho.titulo}</h2>
                                <p className="portfolio-card-texto">{trabalho.descricao}</p>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </main>
    );
}