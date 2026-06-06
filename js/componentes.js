/*================ PAGES ================*/
/* Função especifica que irá gerar, por meio de JS React, um código XML para a parte do header que pode ser reaproveitado em todas as páginas que o contenha */
function Header(props) {
    /* Constante para controlar o estado do menu (aberto ou fechado), ou seja, quando ele estiver aberto é o menu normal para tela desktop mas quando estiver fechado é o menu hamburguer com o @media */
    const [menuAberto, setMenuAberto] = React.useState(false);

    /* Serve para dizer o caminho para os arquivos do React, ou seja, para as imagens e links funcionarem mesmo quando o header for chamado em outras páginas que estão em pastas diferentes */
    const caminho = props.caminho;

    return (
        <header className={menuAberto ? 'menu-aberto' : ''}>
            {/* No react a palavra reservada class vira className */}
            <div className="header-left">
                <img src={`${caminho}img/logo_central_da_estampa.jpg`} alt="Logo Central da Estampa" className="nav-logo" />
                <nav>
                    <a className="a-navbar" href={`${caminho}index.html#inicio`}>INÍCIO</a>
                    <a className="a-navbar" href={`${caminho}sobre.html`}>SOBRE</a>
                    <a className="a-navbar" href={`${caminho}produtos.html`}>PRODUTOS</a>
                    <a className="a-navbar" href={`${caminho}index.html#portifolio`}>PORTIFÓLIO</a>
                </nav>
            </div>

            <div className="header-right">
                <div className="orcamento">
                    <a href="https://wa.me/5561993401162?text=Olá,%20gostaria%20de%20um%20orçamento." target="_blank"
                        rel="noopener noreferrer" className="a-orcamento">Orçamento</a>
                </div>
                <div className="menu-icons">
                    <svg xmlns="http://www.w3.org/2000/svg" className="header-icon" viewBox="0 -960 960 960" width="24px" fill="#000">
                        <path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" />
                    </svg>
                    <a href="../adm_login.html"><svg xmlns="http://www.w3.org/2000/svg" className="header-icon" viewBox="0 -960 960 960" width="24px" fill="#000">
                        <path d="M480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM160-160v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Zm80-80h480v-32q0-11-5.5-20T700-306q-54-27-109-40.5T480-360q-56 0-111 13.5T260-306q-9 5-14.5 14t-5.5 20v32Zm240-320q33 0 56.5-23.5T560-640q0-33-23.5-56.5T480-720q-33 0-56.5 23.5T400-640q0 33 23.5 56.5T480-560Zm0-80Zm0 400Z" />
                    </svg></a>
                    <svg xmlns="http://www.w3.org/2000/svg" className="header-icon" viewBox="0 -960 960 960" width="24px" fill="#000">
                        <path d="M280-80q-33 0-56.5-23.5T200-160q0-33 23.5-56.5T280-240q33 0 56.5 23.5T360-160q0 33-23.5 56.5T280-80Zm400 0q-33 0-56.5-23.5T600-160q0-33 23.5-56.5T680-240q33 0 56.5 23.5T760-160q0 33-23.5 56.5T680-80ZM246-720l96 200h280l110-200H246Zm-38-80h590q23 0 35 20.5t1 41.5L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68-39.5t-2-78.5l54-98-144-304H40v-80h130l38 80Zm134 280h280-280Z" />
                    </svg>
                </div>
            </div>
            
            {/* As confifurações anteriores para fazer o menu hamburguer funcionar são mudadas para um button que gerencia essa função quando tem @media */}
            <button className="burger-icon" onClick={() => setMenuAberto(!menuAberto)}>
                <div className="burger-risk"></div>
                <div className="burger-risk"></div>
                <div className="burger-risk"></div>
            </button>
        </header>
    );
}

/* Função para gerar o footer para ser reaproveitado em todas as páginas que o contenha */
function Footer() {
    return (
        <footer>
            <p>© 2026 Central da Estampa. Todos os direitos reservados.</p>
            <p>Desenvolvido por Grupo 8</p>
        </footer>
    );
}

/*================ ADMINISTRADOR ================*/
window.HeaderAdmin = function HeaderAdmin() {
    // Função que "escuta" qual opção do select foi clicada e redireciona a página
    const lidarComNavegacao = (e) => {
        const opcaoEscolhida = e.target.value;
        
        if (opcaoEscolhida === 'site') window.location.href = 'index.html';
        if (opcaoEscolhida === 'logout') window.location.href = 'adm_login.html';
        
        // Retorna o seletor para a palavra "Sair" (placeholder) após o clique
        e.target.value = "";
    };

    return (
        <header className="adm-header">
            <div className="adm-header-right">
                {/* Select clicável substituindo o link e a div customizada */}
                <select className="adm-select-box" onChange={lidarComNavegacao} defaultValue="">
                    <option value="" disabled hidden>Sair</option>
                    <option value="site">Ir para o site</option>
                    <option value="logout">Desconectar</option>
                </select>
            </div>
        </header>
    );
}

// 2. A Sidebar agora engloba o Logo no topo
window.SidebarAdmin = function SidebarAdmin({ paginaAtiva }) {
    return (
        <aside className="adm-sidebar">
            <div className="adm-logo-wrapper">
                <img src="img/logo_central_da_estampa.jpg" alt="Logo Central da Estampa" className="adm-logo" />
            </div>

            <div className="adm-profile">
                <div className="profile-avatar"></div>
                <div className="profile-info">
                    {/* Select substituindo o span do "Usuário ▼" */}
                    <select className="adm-select-box profile-select" defaultValue="">
                        <option value="" disabled hidden>Usuário</option>
                        <option value="perfil">Meu Perfil</option>
                        <option value="config">Preferências</option>
                    </select>
                    <span className="profile-role">Cargo</span>
                </div>
            </div>

            <nav className="adm-nav">
                <a href="adm_estatisticas.html" className={`adm-nav-item ${paginaAtiva === 'estatisticas' ? 'active' : ''}`}>
                    <svg className="nav-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M280-280h80v-400h-80v400Zm160 0h80v-240h-80v240Zm160 0h80v-320h-80v320ZM120-120v-80h720v80H120Z" /></svg>
                    Estatisticas
                </a>
                <a href="adm_produtos.html" className={`adm-nav-item ${paginaAtiva === 'produtos' ? 'active' : ''}`}>
                    <svg className="nav-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M280-120q-33 0-56.5-23.5T200-200V-600q0-33 23.5-56.5T280-680h400q33 0 56.5 23.5T760-600v400q0 33-23.5 56.5T680-120H280Zm0-80h400v-400H280v400Zm200-120q50 0 85-35t35-85H400q0 50 35 85t85 35ZM280-200v-400 400Z" /></svg>
                    Produtos
                </a>
                <a href="#" className={`adm-nav-item ${paginaAtiva === 'pedidos' ? 'active' : ''}`}>
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 9.6H21.8392V14.4H0V9.6ZM0 4.8H21.8392V0H0V4.8ZM0 24H13.8977V19.2H0V24ZM29.8006 16.488L31.2103 14.784C31.9846 13.848 33.2354 13.848 34.0097 14.784L35.4193 16.488C36.1936 17.424 36.1936 18.936 35.4193 19.872L34.0097 21.576L29.8006 16.488ZM28.391 18.192L17.8685 30.912V36H22.0775L32.6 23.28L28.391 18.192Z" fill="currentColor" /></svg>
                    Pedidos
                </a>
                <a href="#" className={`adm-nav-item ${paginaAtiva === 'configuracoes' ? 'active' : ''}`}>
                    <svg className="nav-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="m370-80-16-128q-19-5-39-15t-35-24l-119 50L78-368l105-78q-2-10-2-20t2-20L78-564l82-142 119 50q16-14 35-24t39-15l16-128h164l16 128q19 5 39 15t35 24l119-50 82 142-105 78q2 10 2 20t-2 20l105 78-82 142-119-50q-16 14-35 24t-39 15L526-80H370Zm80-280q50 0 85-35t35-85q0-50-35-85t-85-35q-50 0-85 35t-35 85q0 50 35 85t85 35Z"/></svg>
                    Configurações
                </a>
            </nav>
        </aside>
    );
}

// 3. Layout Mestre: Flex Row (Lado a lado)
window.LayoutAdmin = function LayoutAdmin({ children, paginaAtiva }) {
    return (
        <div className="adm-wrapper">
            {/* Coluna da Esquerda */}
            <SidebarAdmin paginaAtiva={paginaAtiva} />
            
            {/* Coluna da Direita (Header + Conteúdo) */}
            <div className="adm-content-wrapper">
                <HeaderAdmin />
                <main className="adm-main">
                    {children}
                </main>
            </div>
        </div>
    );
}

/* Essa parte faz com que todo o código feito aqui seja renderizado nas divs header-root e footer-root que estão no HTML */
const headerContainer = document.getElementById('header-root');
// Verifica se o headerContainer existe antes de tentar renderizar o componente Header
if (headerContainer) {
    // Lê o atributo data-path do HTML
    const caminhoBase = headerContainer.getAttribute('data-path') || './';
    const rootHeader = ReactDOM.createRoot(headerContainer);
    // Envia o caminhoBase para dentro do Header usando a prop 'caminho'
    rootHeader.render(<Header caminho={caminhoBase} />);
}

const footerContainer = document.getElementById('footer-root');
// Verifica se o footerContainer existe antes de tentar renderizar o componente Footer
if (footerContainer) {
    const rootFooter = ReactDOM.createRoot(footerContainer);
    rootFooter.render(<Footer />);
}