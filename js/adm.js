/*================ ADM-LOGIN ================*/
/* Função especifica que irá permitir login na áre do administrador */
function LoginAdmin() {
    // Uso  do useState para criar uma variavel constante que pode mudar de valor e égarantir que ela se atualize automaticamente
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [erro, setErro] = React.useState('');

    // Ação para quando se faz o login (mjanda o forms)
    const fazerLogin = (evento) => {
        evento.preventDefault(); // Serve, unicamente, para evitar o recarregamento padrão da página

        // Simula uma validação por Banco de Dados
        if (email === 'admin@admin.com' && password === '123456') {
            // Com o email e senha corretos ele muda para a página seguinte quando aperta Entrar
            window.location.href = 'adm_estatisticas.html';
        } else {
            setErro('Credenciais inválidas. Tente novamente.');
            // Caso o email, ou a senha, estejam incorreras ele limpa o campo de senha para o usuário possa tentar de novo
            setPassword('');
        }
    };

    return (
        <div className="login-body">
            {/* Elementos decorativos de fundo */}
            <div className="decor-circle decor-top-left"></div>
            <div className="decor-circle decor-bottom-right"></div>

            <div className="login-container">
                {/* Logo */}
                <div className="logo-wrapper">
                    <img src="img/nova_logo-central_da_estampa.jpg" alt="Logo Central da Estampa" className="login-logo" />
                </div>

                {/* Card de Login */}
                <div className="login-card">
                    <h1 className="login-title">Admin Login</h1>
                    <p className="login-subtitle">Entre com suas credenciais</p>

                    {/* Alerta de erro renderizado condicionalmente */}
                    {erro && (
                        <div style={{ color: '#c62828', backgroundColor: '#ffebee', padding: '12px', borderRadius: '6px', marginBottom: '20px', textAlign: 'center', fontSize: '14px', fontWeight: 'bold' }}>
                            {erro}
                        </div>
                    )}

                    <form className="login-form" onSubmit={fazerLogin}>
                        <div className="input-group">
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                placeholder=" "
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <label htmlFor="email">Email</label>
                            <span className="input-line"></span>
                        </div>

                        <div className="input-group">
                            <input
                                type="password"
                                id="password"
                                name="password"
                                required
                                placeholder=" "
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <label htmlFor="password">Senha</label>
                            <span className="input-line"></span>
                        </div>

                        <div className="form-actions">
                            <label className="remember-me">
                                <input type="checkbox" name="remember" id="remember" />
                                <span className="checkbox-custom"></span>
                                <span className="remember-text">Lembrar-me</span>
                            </label>
                            <a href="#" className="forgot-password">Esqueceu a senha?</a>
                        </div>

                        <button type="submit" className="btn-login">Entrar</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

/*================ ADM-ESTATISTICAS ================*/
// 1. O SEU BANCO DE DADOS (Lincado diretamente com a Tabela e com a API do Gráfico)
const dadosProdutos = [
    {
        categoria: "Azulejo de Mesa", total: 15, pedidos: 45, status: "Alto", badge: "badge-alto",
        bar2020: 55, bar2021: 85, bar2022: 38,
        icone: <svg className="table-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h560v-560H200v560Z" /></svg>
    },
    {
        categoria: "Bloco de Notas", total: 8, pedidos: 12, status: "Médio", badge: "badge-medio",
        bar2020: 85, bar2021: 10, bar2022: 48,
        icone: <svg className="table-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M240-80q-33 0-56.5-23.5T160-160v-640q0-33 23.5-56.5T240-920h320l240 240v520q0 33-23.5 56.5T720-80H240Zm280-560v-200H240v640h480v-440H520Z" /></svg>
    },
    {
        categoria: "Bolsa Mochila", total: 5, pedidos: 8, status: "Baixo", badge: "badge-baixo",
        bar2020: 50, bar2021: 49, bar2022: 46,
        icone: <svg className="table-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M280-80q-33 0-56.5-23.5T200-160v-367q-31-15-45.5-44.5T140-640q0-50 35-85t85-35h440q50 0 85 35t35 85q0 39-14.5 68.5T760-527v367q0 33-23.5 56.5T680-80H280Zm0-80h400v-280H280v280Zm200-360q25 0 42.5-17.5T540-580q0-25-17.5-42.5T480-640q-25 0-42.5 17.5T420-580q0 25 17.5 42.5T480-520Z" /></svg>
    },
    {
        categoria: "Caneca", total: 25, pedidos: 120, status: "Alto", badge: "badge-alto",
        bar2020: 66, bar2021: 63, bar2022: 94,
        icone: <svg className="table-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M200-120q-33 0-56.5-23.5T120-200v-440q0-33 23.5-56.5T200-720h400v320q66 0 113 47t47 113q0 66-47 113t-113 47H200Zm0-80h400v-80h120q33 0 56.5-23.5T800-360q0-33-23.5-56.5T720-440H600v-200H200v440Z" /></svg>
    },
    {
        categoria: "Camisas", total: 50, pedidos: 200, status: "Alto", badge: "badge-alto",
        bar2020: 38, bar2021: 11, bar2022: 65,
        icone: <svg className="table-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M280-800q-27 0-47-11.5T200-844L44-688l56 94 100-60v474q0 33 23.5 56.5T280-100h400q33 0 56.5-23.5T760-180v-474l100 60 56-94L760-844q-13 20-33 31.5t-47 11.5H580q0 42-29 71t-71 29q-42 0-71-29t-29-71H280Z" /></svg>
    },
    {
        categoria: "Ecobag", total: 10, pedidos: 65, status: "Alto", badge: "badge-alto",
        bar2020: 64, bar2021: 48, bar2022: 70,
        icone: <svg className="table-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M280-80q-33 0-56.5-23.5T200-160v-480q0-33 23.5-56.5T280-760h80q0-83 58.5-141.5T500-960q83 0 141.5 58.5T700-760h80q33 0 56.5 23.5T860-640v480q0 33-23.5 56.5T780-80H280Zm0-80h500v-480H280v480Zm160-560h120q0-41-29-70.5T500-880q-42 0-71 29.5T440-720Z" /></svg>
    },
    {
        categoria: "Placa de Mesa", total: 3, pedidos: 8, status: "Alto", badge: "badge-alto",
        bar2020: 27, bar2021: 82, bar2022: 82,
        icone: <svg className="table-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M120-120v-80h720v80H120Zm80-160v-400h560v400H200Z" /></svg>
    }
];

function EstatisticasAdmin() {
    const [menuSairAberto, setMenuSairAberto] = React.useState(false);

    // Cálculos automatizados para os Cards
    const qtdTotalProdutos = dadosProdutos.reduce((acc, item) => acc + item.total, 0);
    const qtdPedidosMensais = dadosProdutos.reduce((acc, item) => acc + item.pedidos, 0);

    // 2. INTEGRAÇÃO DA API REST DO CHART.JS
    React.useEffect(() => {
        const ctx = document.getElementById('meuGraficoAPI');
        if (!ctx) return;

        // Separando os dados do array para alimentar os datasets da API
        const labelsCategorias = dadosProdutos.map(item => item.categoria);
        const dados2020 = dadosProdutos.map(item => item.bar2020);
        const dados2021 = dadosProdutos.map(item => item.bar2021);
        const dados2022 = dadosProdutos.map(item => item.bar2022);

        const chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labelsCategorias,
                datasets: [
                    { label: '2020', data: dados2020, backgroundColor: '#8979ff', borderRadius: 4 },
                    { label: '2021', data: dados2021, backgroundColor: '#ff928a', borderRadius: 4 },
                    { label: '2022', data: dados2022, backgroundColor: '#3cc3df', borderRadius: 4 }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true, grid: { color: 'rgba(255, 255, 255, 0.1)' }, ticks: { color: '#333', font: { weight: 'bold' } } },
                    x: { grid: { display: false }, ticks: { color: '#000', font: { weight: 'bold' } } }
                },
                plugins: {
                    legend: { labels: { color: '#000', font: { weight: 'bold' } } }
                }
            }
        });

        return () => chart.destroy();
    }, []);

    const toggleMenu = (e) => {
        e.preventDefault();
        setMenuSairAberto(!menuSairAberto);
    };

    return (
        <div className="adm-body">
            {/* Top Header */}
            <header className="adm-header">
                <div className="adm-header-left">
                    <img src="img/nova_logo-central_da_estampa.jpg" alt="Logo Central da Estampa" className="adm-logo" />
                </div>
                <div className="adm-header-right">
                    <div className="adm-user-menu" style={{ position: 'relative' }}>
                        <a href="#" className="adm-menu-trigger" onClick={toggleMenu}>
                            Sair <span className="caret">▼</span>
                        </a>
                        {/* Dropdown com lógicas de navegação */}
                        {menuSairAberto && (
                            <div className="adm-dropdown-menu" style={{ display: 'flex', flexDirection: 'column', position: 'absolute', top: '40px', right: '0', backgroundColor: '#fff', padding: '15px', borderRadius: '5px', boxShadow: '0 4px 10px rgba(0,0,0,0.2)', gap: '10px', minWidth: '150px', zIndex: 1000 }}>
                                <a href="index.html" style={{ color: '#000', textDecoration: 'none' }}>Ir para o site</a>
                                <a href="adm_login.html" style={{ color: '#d32f2f', textDecoration: 'none' }}>Desconectar</a>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <div className="adm-layout">
                {/* Sidebar */}
                <aside className="adm-sidebar">
                    <div className="adm-profile">
                        <div className="profile-pic-wrapper">
                            <div className="profile-avatar"></div>
                        </div>
                        <div className="profile-info">
                            <div className="profile-name-wrapper">
                                <span className="profile-name">Usuário</span>
                                <span className="caret">▼</span>
                            </div>
                            <span className="profile-role">Cargo</span>
                        </div>
                    </div>

                    <nav className="adm-nav">
                        <a href="adm_estatisticas.html" className="adm-nav-item active">
                            <svg className="nav-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor">
                                <path d="M280-280h80v-400h-80v400Zm160 0h80v-240h-80v240Zm160 0h80v-320h-80v320ZM120-120v-80h720v80H120Z" />
                            </svg>
                            Estatisticas
                        </a>
                        <a href="#" className="adm-nav-item">
                            <svg className="nav-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor">
                                <path d="M280-120q-33 0-56.5-23.5T200-200V-600q0-33 23.5-56.5T280-680h400q33 0 56.5 23.5T760-600v400q0 33-23.5 56.5T680-120H280Zm0-80h400v-400H280v400Zm200-120q50 0 85-35t35-85H400q0 50 35 85t85 35ZM280-200v-400 400Z" />
                            </svg>
                            Produtos
                        </a>
                        <a href="#" className="adm-nav-item">
                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 9.6H21.8392V14.4H0V9.6ZM0 4.8H21.8392V0H0V4.8ZM0 24H13.8977V19.2H0V24ZM29.8006 16.488L31.2103 14.784C31.9846 13.848 33.2354 13.848 34.0097 14.784L35.4193 16.488C36.1936 17.424 36.1936 18.936 35.4193 19.872L34.0097 21.576L29.8006 16.488ZM28.391 18.192L17.8685 30.912V36H22.0775L32.6 23.28L28.391 18.192Z" fill="currentColor" />
                            </svg>
                            Pedidos
                        </a>
                        <a href="#" className="adm-nav-item">
                            <svg width="36" height="36" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                                <path d="M31.7631 19.7625C31.8402 19.2 31.8788 18.6187 31.8788 18C31.8788 17.4 31.8402 16.8 31.7438 16.2375L35.6569 13.275C36.0039 13.0125 36.1002 12.5062 35.8882 12.1312L32.1872 5.90625C31.9559 5.49375 31.474 5.3625 31.0499 5.49375L26.4429 7.29375C25.4791 6.58125 24.4575 5.98125 23.3202 5.53125L22.6263 0.76875C22.5491 0.31875 22.1636 0 21.701 0H14.299C13.8364 0 13.4701 0.31875 13.393 0.76875L12.6991 5.53125C11.5618 5.98125 10.5209 6.6 9.57635 7.29375L4.96937 5.49375C4.5453 5.34375 4.0634 5.49375 3.83208 5.90625L0.150354 12.1312C-0.0809588 12.525 -0.00385475 13.0125 0.381667 13.275L4.29471 16.2375C4.19833 16.8 4.12123 17.4188 4.12123 18C4.12123 18.5812 4.15978 19.2 4.25616 19.7625L0.343115 22.725C-0.00385472 22.9875 -0.100235 23.4937 0.111802 23.8687L3.81281 30.0938C4.04412 30.5062 4.52602 30.6375 4.9501 30.5062L9.55708 28.7062C10.5209 29.4187 11.5425 30.0187 12.6798 30.4687L13.3737 35.2313C13.4701 35.6813 13.8364 36 14.299 36H21.701C22.1636 36 22.5492 35.6813 22.607 35.2313L23.3009 30.4687C24.4382 30.0187 25.4791 29.4187 26.4236 28.7062L31.0306 30.5062C31.4547 30.6562 31.9366 30.5062 32.1679 30.0938L35.8689 23.8687C36.1002 23.4562 36.0039 22.9875 35.6376 22.725L31.7631 19.7625ZM18 24.75C14.1833 24.75 11.0606 21.7125 11.0606 18C11.0606 14.2875 14.1833 11.25 18 11.25C21.8167 11.25 24.9394 14.2875 24.9394 18C24.9394 21.7125 21.8167 24.75 18 24.75Z" />
                            </svg>
                            Configurações
                        </a>
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="adm-main">
                    
                    {/* Section 1: Quantidade de Produtos */}
                    <section className="adm-section">
                        <h2 className="section-title">Quantidade de Produtos</h2>
                        <div className="stat-cards">
                            {/* Card 1 */}
                            <div className="stat-card">
                                <div className="stat-card-left">
                                    <div className="stat-icon-bg">
                                        <svg className="stat-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="#010B40"><path d="M480-120 160-280V-600l320-160 320 160v320L480-120Zm0-94 240-120v-193L480-413 240-533v193l240 120Zm0-279 231-117-231-115-231 115 231 117ZM240-334v-193 193Zm480 0v-193 193Z" /></svg>
                                    </div>
                                </div>
                                <div className="stat-card-right">
                                    <span className="stat-card-title">TOTAL DE PRODUTOS</span>
                                    <span className="stat-card-value">{qtdTotalProdutos}</span>
                                    <span className="stat-card-trend">▲ 0,0%</span>
                                </div>
                            </div>
                            {/* Card 2 */}
                            <div className="stat-card">
                                <div className="stat-card-left">
                                    <div className="stat-icon-bg">
                                        <svg className="stat-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="#010B40"><path d="m424-296 282-282-56-56-226 226-114-114-56 56 170 170Zm56 216q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q133 0 226.5-93.5T800-480q0-133-93.5-226.5T480-800q-133 0-226.5 93.5T160-480q0 133 93.5 226.5T480-160Zm0-320Z" /></svg>
                                    </div>
                                </div>
                                <div className="stat-card-right">
                                    <span className="stat-card-title">TOTAL DE PRODUTOS</span>
                                    <span className="stat-card-value">{qtdPedidosMensais}</span>
                                    <span className="stat-card-trend">▲ 0,0%</span>
                                </div>
                            </div>
                            {/* Card 3 */}
                            <div className="stat-card">
                                <div className="stat-card-left">
                                    <div className="stat-icon-bg">
                                        <svg className="stat-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="#010B40"><path d="M784-512 512-784q-11-11-25.5-15.5T457-804H160q-33 0-56.5 23.5T80-724v297q0 15 4.5 29.5T100-372l272 272q11 11 26 15.5t30 4.5q15 0 29.5-4.5T484 316l300-300q11-11 15.5-25t4.5-29.5q0-15-4.5-29.5T784-512ZM428-128 156-400v-297h297l272 272-297 297Zm-188-432q25 0 42.5-17.5T300-620q0-25-17.5-42.5T240-680q-25 0-42.5 17.5T180-620q0 25 17.5 42.5T240-560Z" /></svg>
                                    </div>
                                </div>
                                <div className="stat-card-right">
                                    <span className="stat-card-title">TOTAL DE PRODUTOS</span>
                                    <span className="stat-card-value">0.000</span>
                                    <span className="stat-card-trend">▲ 0,0%</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 2: Distribuição por Categoria (AQUI MUDOU PARA CARREGAR A API) */}
                    <section className="adm-section">
                        <h2 className="section-title">Distribuição por Categoria</h2>
                        {/* A caixa branca original agora abriga o Canvas da API de Gráficos */}
                        <div className="chart-box" style={{ position: 'relative', height: '400px', width: '100%' }}>
                            <canvas id="meuGraficoAPI"></canvas>
                        </div>
                    </section>

                    {/* Section 3: Organização de produtos por categoria */}
                    <section className="adm-section">
                        <h2 className="section-title">Organização de produtos por categoria</h2>
                        <div className="table-responsive">
                            <table className="adm-table">
                                <thead>
                                    <tr>
                                        <th align="left">Categoria</th>
                                        <th align="center">Total de produtos</th>
                                        <th align="center">Pedidos Mensais</th>
                                        <th align="right">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {/* Mapeamento dinâmico sem alterar as estruturas internas e classes CSS */}
                                    {dadosProdutos.map((item, index) => (
                                        <tr key={index}>
                                            <td align="left">
                                                <div className="table-category-cell">
                                                    {item.icone}
                                                    <span>{item.categoria}</span>
                                                </div>
                                            </td>
                                            <td align="center" className="table-num">{item.total}</td>
                                            <td align="center" className="table-num">{item.pedidos}</td>
                                            <td align="right"><span className={`badge ${item.badge}`}>{item.status}</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
}

/*================ ADM-PRODUTOS ================*/
// MOCK DE BANCO DE DADOS (Lista de Produtos)
const listaProdutos = [
    { id: "#01", nome: "Azulejo de Mesa", img: "img/imagem_ilustrativa_placa_de_mesa_mdf_01-central_da_estampa.jpg", desc: "Lorem ipsum", tamanho: "15x15", cor: "Branco", categoria: "Azulejo de Mesa" },
    { id: "#02", nome: "Bloco de Notas", img: "img/imagem_ilustrativa_placa_de_mesa_mdf_01-central_da_estampa.jpg", desc: "Lorem ipsum", tamanho: "15x15", cor: "Branco", categoria: "Bloco de Notas" },
    { id: "#03", nome: "Bolsa Mochila", img: "img/imagem_ilustrativa_placa_de_mesa_mdf_01-central_da_estampa.jpg", desc: "Lorem ipsum", tamanho: "15x15", cor: "Branco", categoria: "Bolsa Mochila" },
    { id: "#04", nome: "Caneca Branca", img: "img/imagem_ilustrativa_placa_de_mesa_mdf_01-central_da_estampa.jpg", desc: "Lorem ipsum", tamanho: "15x15", cor: "Branco", categoria: "Caneca" },
    { id: "#05", nome: "Camisa Gola Padre", img: "img/imagem_ilustrativa_placa_de_mesa_mdf_01-central_da_estampa.jpg", desc: "Lorem ipsum", tamanho: "15x15", cor: "Branco", categoria: "Camisas" },
    { id: "#06", nome: "Camisa Gola Polo", img: "img/imagem_ilustrativa_placa_de_mesa_mdf_01-central_da_estampa.jpg", desc: "Lorem ipsum", tamanho: "15x15", cor: "Preto", categoria: "Camisas" },
    { id: "#07", nome: "Camisa Manga Curta", img: "img/imagem_ilustrativa_placa_de_mesa_mdf_01-central_da_estampa.jpg", desc: "Lorem ipsum", tamanho: "15x15", cor: "Preto", categoria: "Camisas" },
    { id: "#08", nome: "Camisa Manga Longa", img: "img/imagem_ilustrativa_placa_de_mesa_mdf_01-central_da_estampa.jpg", desc: "Lorem ipsum", tamanho: "15x15", cor: "Preto", categoria: "Camisas" },
    { id: "#09", nome: "Ecobag", img: "img/imagem_ilustrativa_placa_de_mesa_mdf_01-central_da_estampa.jpg", desc: "Lorem ipsum", tamanho: "15x15", cor: "Bege", categoria: "Ecobag" },
    { id: "#10", nome: "Placa de Mesa MDF", img: "img/imagem_ilustrativa_placa_de_mesa_mdf_01-central_da_estampa.jpg", desc: "Lorem ipsum", tamanho: "15x15", cor: "Branco", categoria: "Placa de Mesa" }
];

function ProdutosAdmin() {
    const [menuSairAberto, setMenuSairAberto] = React.useState(false);

    return (
        <div className="adm-body">
            {/* TOP HEADER */}
            <header className="adm-header">
                <div className="adm-header-left">
                    <img src="img/nova_logo-central_da_estampa.jpg" alt="Logo Central da Estampa" className="adm-logo" />
                </div>
                <div className="adm-header-right">
                    <div className="adm-user-menu" style={{ position: 'relative' }}>
                        <a href="#" className="adm-menu-trigger" onClick={(e) => { e.preventDefault(); setMenuSairAberto(!menuSairAberto); }}>
                            Sair <span className="caret">▼</span>
                        </a>
                        {menuSairAberto && (
                            <div className="adm-dropdown-menu" style={{ display: 'flex', flexDirection: 'column', position: 'absolute', top: '40px', right: '0', backgroundColor: '#fff', padding: '15px', borderRadius: '5px', boxShadow: '0 4px 10px rgba(0,0,0,0.2)', gap: '10px', minWidth: '150px', zIndex: 1000 }}>
                                <a href="index.html" style={{ color: '#000', textDecoration: 'none' }}>Ir para o site</a>
                                <a href="adm_login.html" style={{ color: '#d32f2f', textDecoration: 'none' }}>Desconectar</a>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <div className="adm-layout">
                {/* SIDEBAR */}
                <aside className="adm-sidebar">
                    <div className="adm-profile">
                        <div className="profile-pic-wrapper">
                            <div className="profile-avatar"></div>
                        </div>
                        <div className="profile-info">
                            <div className="profile-name-wrapper">
                                <span className="profile-name">Usuário</span>
                                <span className="caret">▼</span>
                            </div>
                            <span className="profile-role">Cargo</span>
                        </div>
                    </div>

                    <nav className="adm-nav">
                        <a href="adm_estatisticas.html" className="adm-nav-item">
                            <svg className="nav-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M280-280h80v-400h-80v400Zm160 0h80v-240h-80v240Zm160 0h80v-320h-80v320ZM120-120v-80h720v80H120Z"/></svg>
                            Estatisticas
                        </a>
                        <a href="adm_produtos.html" className="adm-nav-item active">
                            <svg className="nav-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M280-120q-33 0-56.5-23.5T200-200V-600q0-33 23.5-56.5T280-680h400q33 0 56.5 23.5T760-600v400q0 33-23.5 56.5T680-120H280Zm0-80h400v-400H280v400Zm200-120q50 0 85-35t35-85H400q0 50 35 85t85 35ZM280-200v-400 400Z"/></svg>
                            Produtos
                        </a>
                        <a href="#" className="adm-nav-item">
                            <svg className="nav-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M320-240h480v-80H320v80Zm0-160h480v-80H320v80Zm0-160h480v-80H320v80ZM160-240q-17 0-28.5-11.5T120-280q0-17 11.5-28.5T160-320q17 0 28.5 11.5T200-280q0 17-11.5 28.5T160-240Zm0-160q-17 0-28.5-11.5T120-440q0-17 11.5-28.5T160-480q17 0 28.5 11.5T200-440q0 17-11.5 28.5T160-400Zm0-160q-17 0-28.5-11.5T120-600q0-17 11.5-28.5T160-640q17 0 28.5 11.5T200-600q0 17-11.5 28.5T160-560Z"/></svg>
                            Pedidos
                        </a>
                        <a href="#" className="adm-nav-item">
                            <svg className="nav-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="m370-80-16-128q-19-5-39-15t-35-24l-119 50L78-368l105-78q-2-10-2-20t2-20L78-564l82-142 119 50q16-14 35-24t39-15l16-128h164l16 128q19 5 39 15t35 24l119-50 82 142-105 78q2 10 2 20t-2 20l105 78-82 142-119-50q-16 14-35 24t-39 15L526-80H370Zm80-280q50 0 85-35t35-85q0-50-35-85t-85-35q-50 0-85 35t-35 85q0 50 35 85t85 35Z"/></svg>
                            Configurações
                        </a>
                    </nav>
                </aside>

                {/* MAIN CONTENT */}
                <main className="adm-main">
                    <section className="adm-section">
                        <h2 className="section-title">Produtos Atuais</h2>
                        
                        {/* AQUI ENTRAM OS CONTROLES QUE FALTAVAM NO SEU HTML */}
                        <div className="produtos-header-controls">
                            <select className="filtro-select">
                                <option value="">Filtro de categorias</option>
                                <option value="Azulejo de Mesa">Azulejo de Mesa</option>
                                <option value="Caneca">Caneca</option>
                                <option value="Camisas">Camisas</option>
                            </select>
                            
                            <button className="btn-adicionar">
                                + Adicionar novo produto
                            </button>
                        </div>

                        <div className="table-responsive">
                            <table className="adm-table">
                                <thead>
                                    <tr>
                                        <th></th>
                                        <th align="center">Nome do Produto</th>
                                        <th align="center">ID</th>
                                        <th align="left">Descrição</th>
                                        <th align="center">Tamanhos</th>
                                        <th align="center">Cores</th>
                                        <th align="left">Categoria</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {/* Mapeamento dinâmico da lista de produtos */}
                                    {listaProdutos.map((produto, index) => (
                                        <tr key={index}>
                                            <td align="center">
                                                <img src={produto.img} alt={produto.nome} className="table-product-img" />
                                            </td>
                                            <td align="center"><span className="table-product-name">{produto.nome}</span></td>
                                            <td align="center">{produto.id}</td>
                                            <td align="left">{produto.desc}</td>
                                            <td align="center">{produto.tamanho}</td>
                                            <td align="center">{produto.cor}</td>
                                            <td align="left">{produto.categoria}</td>
                                            <td align="right">
                                                <div className="table-actions-cell">
                                                    {/* Ícone Editar Original */}
                                                    <svg className="action-icon edit-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor">
                                                        <path d="M200-200h57l359-359-57-57-359 359v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/>
                                                    </svg>
                                                    {/* Ícone Deletar Original */}
                                                    <svg className="action-icon delete-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor">
                                                        <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/>
                                                    </svg>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
}



/*================ RENDERIZAÇÃO INTELIGENTE E DEFENSIVA ================*/

// 1. Renderiza o Login (se a div existir na página)
const loginContainer = document.getElementById('login-root');
if (loginContainer) {
    const rootLogin = ReactDOM.createRoot(loginContainer);
    rootLogin.render(<LoginAdmin />);
}

// 2. Renderiza as Estatísticas (se a div existir na página)
const estatisticasContainer = document.getElementById('admin-root');
if (estatisticasContainer) {
    const rootEstatisticas = ReactDOM.createRoot(estatisticasContainer);
    rootEstatisticas.render(<EstatisticasAdmin />);
}

// 3. Renderiza os Produtos (se a div existir na página)
const produtosContainer = document.getElementById('admin-produtos-root');
if (produtosContainer) {
    const rootProdutos = ReactDOM.createRoot(produtosContainer);
    rootProdutos.render(<ProdutosAdmin />);
}