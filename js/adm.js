/*================ ADM-LOGIN ================*/
/* Função especifica que irá permitir login na área do administrador */
function LoginAdmin() {
    // Uso  do useState para criar uma variavel constante que pode mudar de valor e garantir que ela se atualize automaticamente
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [erro, setErro] = React.useState('');

    // Ação para quando se faz o login (manda o forms)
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

    // Visual da página
    return (
        <div className="login-body">
            {/* Elementos decorativos de fundo */}
            <div className="decor-circle decor-top-left"></div>
            <div className="decor-circle decor-bottom-right"></div>

            <div className="login-container">
                {/* Logo */}
                <div className="logo-wrapper">
                    <img src="img/logo_central_da_estampa.jpg" alt="Logo Central da Estampa" className="login-logo" />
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
/* Função especifica da área de estatísticas da área do administrador */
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
        <LayoutAdmin paginaAtiva="estatisticas">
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
                            {/* É EXATAMENTE AQUI QUE VOCÊ COLA O CÓDIGO NOVO, SUBSTITUINDO O ANTIGO MAP */}
                            {dadosProdutos.map((item, index) => {
                                let statusTexto = "";
                                let classeBadge = "";

                                if (item.pedidos > 30) {
                                    statusTexto = "Alto";
                                    classeBadge = "badge-alto";
                                } else if (item.pedidos >= 10) {
                                    statusTexto = "Médio";
                                    classeBadge = "badge-medio";
                                } else {
                                    statusTexto = "Baixo";
                                    classeBadge = "badge-baixo";
                                }

                                return (
                                    <tr key={index}>
                                        <td align="left">
                                            <div className="table-category-cell">
                                                {item.icone}
                                                <span>{item.categoria}</span>
                                            </div>
                                        </td>
                                        <td align="center" className="table-num">{item.total}</td>
                                        <td align="center" className="table-num">{item.pedidos}</td>
                                        <td align="right">
                                            <span className={`badge ${classeBadge}`}>{statusTexto}</span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>

                    </table>
                </div>
            </section>
        </LayoutAdmin>
    );
}

/*================ ADM-PRODUTOS ================*/
function ProdutosAdmin() {
    // 1. TRANSFORMANDO A LISTA GLOBAL EM UM ESTADO DO REACT
    // Puxamos a lista inicial lá do database.js e colocamos no useState
    const [produtos, setProdutos] = React.useState(window.listaProdutos);

    // 2. FUNÇÃO DE DELETAR
    const deletarProduto = (idParaDeletar) => {
        // Exibe um alerta do navegador pedindo confirmação
        const confirmacao = window.confirm("Tem certeza que deseja excluir este produto?");
        
        if (confirmacao) {
            // O filter cria uma nova lista ignorando o item que tem o ID igual ao que queremos deletar
            const novaLista = produtos.filter(produto => produto.id !== idParaDeletar);
            
            // Avisa o React para atualizar a tela com a nova lista
            setProdutos(novaLista);
            
            // Opcional: Atualiza o banco global para manter os dados sincronizados enquanto não temos um Back-End real
            window.listaProdutos = novaLista; 
        }
    };

    // 3. FUNÇÃO DE ADICIONAR (Versão de Teste)
    const adicionarProduto = () => {
        // Como ainda não temos um formulário, vamos criar um produto genérico para teste
        const novoId = "#" + String(produtos.length + 1).padStart(3, '0'); // Gera um ID tipo #011
        
        const novoProduto = {
            id: novoId,
            nome: "Novo Produto Teste",
            img: "img/nova_logo-central_da_estampa.jpg", // Imagem genérica para não ficar quebrado
            desc: "Descrição gerada automaticamente",
            tamanho: "Único",
            cor: "Padrão",
            categoria: "Lançamentos"
        };

        // Cria uma nova lista pegando tudo que já existia (...produtos) e colocando o novo no final
        const novaLista = [...produtos, novoProduto];
        
        // Atualiza a tela
        setProdutos(novaLista);
        window.listaProdutos = novaLista;
    };

    return (
        <LayoutAdmin paginaAtiva="produtos">
            <section className="adm-section">
                <h2 className="section-title">Produtos Atuais</h2>

                <div className="produtos-header-controls">
                    <select className="filtro-select">
                        <option value="">Filtro de categorias</option>
                        <option value="Azulejo de Mesa">Azulejo de Mesa</option>
                        <option value="Caneca">Caneca</option>
                        <option value="Camisas">Camisas</option>
                    </select>

                    {/* Adicionado o onClick aqui apontando para a nossa função */}
                    <button className="btn-adicionar" onClick={adicionarProduto}>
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
                            {/* ATENÇÃO: Agora fazemos o map na variável de estado 'produtos', e não mais na 'window.listaProdutos' */}
                            {produtos.map((produto, index) => (
                                <tr key={produto.id || index}>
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
                                            {/* Ícone Editar (Pode criar uma função editarProduto no futuro) */}
                                            <svg className="action-icon edit-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor">
                                                <path d="M200-200h57l359-359-57-57-359 359v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z" />
                                            </svg>
                                            
                                            {/* Ícone Deletar com o onClick chamando a função e passando o ID do produto dessa linha */}
                                            <svg 
                                                className="action-icon delete-icon" 
                                                onClick={() => deletarProduto(produto.id)} 
                                                xmlns="http://www.w3.org/2000/svg" 
                                                viewBox="0 -960 960 960" 
                                                fill="currentColor"
                                            >
                                                <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" />
                                            </svg>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </LayoutAdmin>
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