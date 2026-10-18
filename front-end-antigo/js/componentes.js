/*================ PAGES ================*/
/* Função especifica que irá gerar, por meio de JS React, um código XML para a parte do header que pode ser reaproveitado em todas as páginas que o contenha */
/* --- HEADER --- */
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

/* --- FOOTER --- */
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
// Window é usado para tornar os dados acessíveis globalmente, ou seja, qualquer arquivo js pode acessa-lo sem o uso de import.
/* --- HEADER--- */
window.HeaderAdmin = function HeaderAdmin() {
    // Serve para saber qual opção do select foi clicada e redireciona a página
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
                {/* defaultValue="" aponta para a option com value="" que tem disabled hidden — isso faz ela aparecer como texto fixo ("Sair") sem ser selecionável pelo usuário.
                  * É o padrão React para placeholder em <select>. */}
                <select className="adm-select-box" onChange={lidarComNavegacao} defaultValue="">
                    <option value="" disabled hidden>Sair</option>
                    <option value="site">Ir para o site</option>
                    <option value="logout">Desconectar</option>
                </select>
            </div>
        </header>
    );
}

/* --- ASIDE --- */
/* A paginaAtiva é passada como prop, indicando qual página está aberta no momento (ex: "estatisticas", "produtos"). Permitindo que o item de navegação correspondente receba a classe 'active' automaticamente. */
window.SidebarAdmin = function SidebarAdmin({ paginaAtiva }) {
    return (
        <aside className="adm-sidebar">
            <div className="adm-logo-wrapper">
                <img src="img/logo_central_da_estampa.jpg" alt="Logo Central da Estampa" className="adm-logo" />
            </div>

            <div className="adm-profile">
                <div className="profile-avatar"></div>
                <div className="profile-info">
                    <select className="adm-select-box profile-select" defaultValue="">
                        <option value="" disabled hidden>Usuário</option>
                        <option value="perfil">Meu Perfil</option>
                        <option value="config">Preferências</option>
                    </select>
                    <span className="profile-role">Cargo</span>
                </div>
            </div>

            <nav className="adm-nav">
                {/* Template literal (``) permite misturar texto fixo com JS usando ${}. E o ternário dentro do ${} funciona como um if/else em linha: se paginaAtiva === 'estatisticas' → adiciona 'active', senão adiciona ''. */}
                <a href="adm_estatisticas.html" className={`adm-nav-item ${paginaAtiva === 'estatisticas' ? 'active' : ''}`}>
                    <svg className="nav-icon" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 11.25H0V36H9V11.25Z" fill="currentColor" />
                        <path d="M36 20.25H27V36H36V20.25Z" fill="currentColor" />
                        <path d="M22.5 0H13.5V36H22.5V0Z" fill="currentColor" />
                    </svg>
                    Estatisticas
                </a>
                <a href="adm_produtos.html" className={`adm-nav-item ${paginaAtiva === 'produtos' ? 'active' : ''}`}>
                    <svg className="nav-icon" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.81 36C9.81907 36 8.97079 35.6475 8.26514 34.9425C7.55948 34.2375 7.20666 33.39 7.20666 32.4C7.20666 31.41 7.55948 30.5625 8.26514 29.8575C8.97079 29.1525 9.81907 28.8 10.81 28.8C11.8009 28.8 12.6492 29.1525 13.3548 29.8575C14.0605 30.5625 14.4133 31.41 14.4133 32.4C14.4133 33.39 14.0605 34.2375 13.3548 34.9425C12.6492 35.6475 11.8009 36 10.81 36ZM28.8266 36C27.8357 36 26.9874 35.6475 26.2818 34.9425C25.5761 34.2375 25.2233 33.39 25.2233 32.4C25.2233 31.41 25.5761 30.5625 26.2818 29.8575C26.9874 29.1525 27.8357 28.8 28.8266 28.8C29.8175 28.8 30.6658 29.1525 31.3715 29.8575C32.0771 30.5625 32.43 31.41 32.43 32.4C32.43 33.39 32.0771 34.2375 31.3715 34.9425C30.6658 35.6475 29.8175 36 28.8266 36ZM9.27857 7.2L13.6026 16.2H26.2142L31.1688 7.2H9.27857ZM7.56699 3.6H34.1415C34.8322 3.6 35.3577 3.9075 35.718 4.5225C36.0783 5.1375 36.0933 5.76 35.763 6.39L29.3671 17.91C29.0368 18.51 28.5939 18.975 28.0384 19.305C27.4829 19.635 26.8748 19.8 26.2142 19.8H12.7918L10.81 23.4H32.43V27H10.81C9.45874 27 8.4378 26.4075 7.74716 25.2225C7.05652 24.0375 7.02649 22.86 7.65707 21.69L10.0893 17.28L3.60333 3.6H0V0H5.85541L7.56699 3.6Z" fill="currentColor" />
                    </svg>
                    Produtos
                </a>
                <a href="#" className={`adm-nav-item ${paginaAtiva === 'pedidos' ? 'active' : ''}`}>
                    <svg className="nav-icon" width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 9.6H21.8392V14.4H0V9.6ZM0 4.8H21.8392V0H0V4.8ZM0 24H13.8977V19.2H0V24ZM29.8006 16.488L31.2103 14.784C31.9846 13.848 33.2354 13.848 34.0097 14.784L35.4193 16.488C36.1936 17.424 36.1936 18.936 35.4193 19.872L34.0097 21.576L29.8006 16.488ZM28.391 18.192L17.8685 30.912V36H22.0775L32.6 23.28L28.391 18.192Z" fill="currentColor" /></svg>
                    Pedidos
                </a>
                <a href="#" className={`adm-nav-item ${paginaAtiva === 'configuracoes' ? 'active' : ''}`}>
                    <svg className="nav-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="m370-80-16-128q-19-5-39-15t-35-24l-119 50L78-368l105-78q-2-10-2-20t2-20L78-564l82-142 119 50q16-14 35-24t39-15l16-128h164l16 128q19 5 39 15t35 24l119-50 82 142-105 78q2 10 2 20t-2 20l105 78-82 142-119-50q-16 14-35 24t-39 15L526-80H370Zm80-280q50 0 85-35t35-85q0-50-35-85t-85-35q-50 0-85 35t-35 85q0 50 35 85t85 35Z" /></svg>
                    Configurações
                </a>
            </nav>
        </aside>
    );
}

/*
 * LayoutAdmin é como molde das páginas que levam o header e aside do admin. Usa ele para que não seja necessario repeti-los e passar apenas seu próprio conteúdo entre as tags.
    - Ele recebe dois parâmetros:
        ° children:    o conteúdo específico de cada página, injetado entre as tags <LayoutAdmin>
        ° paginaAtiva: repassado para a SidebarAdmin para destacar o item de navegação correto */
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

/*================ RENDERIZAÇÃO ================*/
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