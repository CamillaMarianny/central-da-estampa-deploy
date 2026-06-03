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
                <img src={`${caminho}img/nova_logo-central_da_estampa.jpg`} alt="Logo Central da Estampa" className="nav-logo" />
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
                    <a href="adm_estatisticas.html"><svg xmlns="http://www.w3.org/2000/svg" className="header-icon" viewBox="0 -960 960 960" width="24px" fill="#000">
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