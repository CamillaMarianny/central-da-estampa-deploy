import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import CarrinhoSidebar from './CarrinhoSidebar';
import BarraPesquisaSidebar from './BarraPesquisaSidebar';
import { useCart } from '../context/CartContext';

export default function Header() {
    const [menuAberto, setMenuAberto] = useState(false);
    const { setCarrinhoAberto } = useCart();
    const [pesquisaAberta, setPesquisaAberta] = useState(false);
    const location = useLocation();

    // Se a URL começar com /admin, não renderiza o Header
    if (location.pathname.startsWith('/admin')) {
        return null;
    }

    return (
        <>
            <header className={menuAberto ? 'menu-aberto' : ''}>
                <div className="header-left">
                    <Link to="/">
                        <img
                            src="img/logo_central_da_estampa.jpg"
                            alt="Logo Central da Estampa"
                            className="nav-logo"
                        />
                    </Link>

                    <nav onClick={() => setMenuAberto(false)}>
                        <Link className="a-navbar" to="/">INÍCIO</Link>
                        <Link className="a-navbar" to="/sobre">SOBRE</Link>
                        <Link className="a-navbar" to="/produtos">PRODUTOS</Link>
                        <Link className="a-navbar" to="/portfolio">PORTIFÓLIO</Link>
                    </nav>
                </div>

                <div className="header-right">
                    <div className="menu-icons">
                        {/* PESQUISA */}
                        <button
                            onClick={() => setPesquisaAberta(true)}
                            style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}
                            aria-label="Abrir Pesquisa"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="header-icon" viewBox="0 -960 960 960" width="24px" fill="#fff">
                                <path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" />
                            </svg>
                        </button>
                        {/* LOGIN ADMIN */}
                        <Link to="/admin/login">
                            <svg xmlns="http://www.w3.org/2000/svg" className="header-icon" viewBox="0 -960 960 960" width="24px" fill="#fff">
                                <path d="M480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM160-160v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Zm80-80h480v-32q0-11-5.5-20T700-306q-54-27-109-40.5T480-360q-56 0-111 13.5T260-306q-9 5-14.5 14t-5.5 20v32Zm240-320q33 0 56.5-23.5T560-640q0-33-23.5-56.5T480-720q-33 0-56.5 23.5T400-640q0 33 23.5 56.5T480-560Zm0-80Zm0 400Z" />
                            </svg>
                        </Link>
                        {/* CARRINHO */}
                        <button
                            onClick={() => setCarrinhoAberto(true)}
                            style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}
                            aria-label="Abrir carrinho"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="header-icon" viewBox="0 -960 960 960" width="24px" fill="#fff">
                                <path d="M280-80q-33 0-56.5-23.5T200-160q0-33 23.5-56.5T280-240q33 0 56.5 23.5T360-160q0 33-23.5 56.5T280-80Zm400 0q-33 0-56.5-23.5T600-160q0-33 23.5-56.5T680-240q33 0 56.5 23.5T760-160q0 33-23.5 56.5T680-80ZM246-720l96 200h280l110-200H246Zm-38-80h590q23 0 35 20.5t1 41.5L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68-39.5t-2-78.5l54-98-144-304H40v-80h130l38 80Zm134 280h280-280Z" />
                            </svg>
                        </button>
                    </div>
                </div>

                <button className="burger-icon" onClick={() => setMenuAberto(!menuAberto)}>
                    <div className="burger-risk"></div>
                    <div className="burger-risk"></div>
                    <div className="burger-risk"></div>
                </button>
            </header>

            {/* Apenas chamamos o componente sem passar Props, pois ele lê o Contexto sozinho */}
            <CarrinhoSidebar />

            <BarraPesquisaSidebar
                isOpen={pesquisaAberta}
                onClose={() => setPesquisaAberta(false)}
            />
        </>
    );
}