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

        // Simula uma validação por Banco de Dados - Temporário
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
            {/* Elementos puramente decorativos — círculos posicionados via CSS */}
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

                    {/* Alerta de erro renderizado condicionalmente (Só aparece no DOM) */}
                    {erro && (
                        <div className="alerta-erro">
                            {erro}
                        </div>
                    )}

                    <form className="login-form" onSubmit={fazerLogin}>
                        <div className="input-group">
                            {/* Inputs controlados - O valor a ser exibido no campo vem do status do react, q qualuqer digitação do usuario atualiza o campo */}
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                placeholder=" " // Utilizado para ativiar o efeito de label flutuante do CSS
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <label htmlFor="email" className="label-form">Email</label>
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
                            <label htmlFor="password" className="label-form">Senha</label>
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
    /* --- QUANTIDADE DE PRODUTOS --- */
    // Simulação de dados atuais com o dados do "banco de dados" (dadosProdutos)
    const qtdTotalProdutos = dadosProdutos.reduce((acc, item) => acc + item.total, 0);
    const qtdOrcamentosEnviados = 124; // Futuro: Substituir por cliques no botão de WhatsApp/Orçamento
    const qtdItensNoCarrinho = dadosProdutos.reduce((acc, item) => acc + item.pedidos, 0);

    /* - Simulação de dados comparativos com os dados do mês anterior para funcionamento dos percentuais dos cards
    - Futuro: A ser substituido com a implementação de back-end
    - */
    const qtdProdutosAnterior = 200;
    const qtdOrcamentosAnterior = 195;
    const qtdItensAnterior = 400;

    /* Com os dados atuais e do mês anterior tem a criação de uma função para calcular a tendência de crescimento ou queda, retornando o valor percentual, a cor e o ícone correspondente */
    const calcularTendencia = (atual, anterior) => {
        if (anterior === 0) return { valor: "0,0", cor: "#888", icone: "—" };

        const diferenca = ((atual - anterior) / anterior) * 100;
        const valorFormatado = Math.abs(diferenca).toFixed(1).replace('.', ','); // Serve para que o valor sempre seja positivo

        if (diferenca > 0) {
            return { valor: valorFormatado, classe: "tendencia-alta", icone: "▲" }; // Alta
        } else if (diferenca < 0) {
            return { valor: valorFormatado, classe: "tendencia-baixa", icone: "▼" }; // Queda
        } else {
            return { valor: "0,0", classe: "tendencia-estavel", icone: "—" }; // Estavel
        }
    };

    // Calculando a tendência individual de cada card
    const tendProdutos = calcularTendencia(qtdTotalProdutos, qtdProdutosAnterior);
    const tendOrcamentos = calcularTendencia(qtdOrcamentosEnviados, qtdOrcamentosAnterior);
    const tendItens = calcularTendencia(qtdItensNoCarrinho, qtdItensAnterior);

    /* --- DISTRIBUIÇÃO POR CATEGORIA - GRÁFICO --- */
    /* - Uso da API Chart.js para criar um gráfico de barras comparando as categorias de produtos ao longo dos anos
    - O useEffect é utilizado para garantir que o código do gráfico seja executado apenas uma vez, após a renderização inicial do componente - fazendo que já exista um canvas no DOM para o Chart.js usar como base para desenhar o gráfico */
    React.useEffect(() => {
        const ctx = document.getElementById('meuGraficoAPI');
        if (!ctx) return; // Sai silenciosamente se o canvas não existir na página, sem quebrar

        // O map() percorre o banco de dados e separa cada campo em seu próprio array. Esses arrays são usados para alimentar os dados do gráfico.
        const labelsCategorias = dadosProdutos.map(item => item.categoria);
        const dados2020 = dadosProdutos.map(item => item.bar2020);
        const dados2021 = dadosProdutos.map(item => item.bar2021);
        const dados2022 = dadosProdutos.map(item => item.bar2022);

        // Leitura das variaveis do variable.css antes de montar o gráfico
        const styles = getComputedStyle(document.documentElement);
        const cor2020 = styles.getPropertyValue('--chart-cor-2020').trim();
        const cor2021 = styles.getPropertyValue('--chart-cor-2021').trim();
        const cor2022 = styles.getPropertyValue('--chart-cor-2022').trim();
        const corTickY = styles.getPropertyValue('--chart-tick-color').trim();
        const corTickX = styles.getPropertyValue('--chart-tick-color-x').trim();
        const corGrid = styles.getPropertyValue('--chart-grid-color').trim();

        // Montagem do gráfico
        const chart = new Chart(ctx, {
            type: 'bar', // tipo do gráfico
            data: {
                labels: labelsCategorias,
                datasets: [
                    { label: '2020', data: dados2020, backgroundColor: cor2020, borderRadius: 4 },
                    { label: '2021', data: dados2021, backgroundColor: cor2021, borderRadius: 4 },
                    { label: '2022', data: dados2022, backgroundColor: cor2022, borderRadius: 4 }
                ]
            },
            options: {
                responsive: true,            // Redimensiona automaticamente com o container pai.
                maintainAspectRatio: false,  // Ignora a proporção padrão do Chart.js e respeita ad o CSS
                scales: {
                    y: {
                        beginAtZero: true,  // Força o eixo Y a começar do zero para o gráfico não começar em num valor alto
                        grid: { color: corGrid },
                        ticks: { color: corTickY, font: { weight: 'bold' } }
                    },
                    x: {
                        grid: { display: false }, // Remove as linhas verticais de grade — deixa mais limpo.
                        ticks: { color: corTickX, font: { weight: 'bold' } }
                    }
                },
                plugins: {
                    legend: { labels: { color: corTickX, font: { weight: 'bold' } } }
                }
            }
        });

        return () => chart.destroy();
        /* é uma função de limpeza, o React executa isso quando o componente sai da tela. Sem ele o gráfico continuaria existindo mesmo que a gente navegasse para outra página, e se voltasse para essa página, um novo gráfico seria criado em cima do antigo, causando erros e lentidão. O destroy() é uma função nativa do Chart.js que remove o gráfico do canvas e libera os recursos associados a ele, garantindo que não haja vazamento de memória ou conflitos visuais. */
    }, []);

    // Visual da página
    return (
        <LayoutAdmin paginaAtiva="estatisticas">
            <section className="adm-section">
                <h2 className="section-title">Quantidade de Produtos</h2>
                <div className="stat-cards">
                    <div className="stat-card">
                        <div className="stat-card-left">
                            <div className="stat-icon-bg">
                                <svg className="stat-icon" viewBox="0 0 65 72" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M28.8889 71.2292V38.1875L0 21.4861V50.4653C0 51.7894 0.315972 52.9931 0.947917 54.0764C1.57986 55.1597 2.46759 56.0324 3.61111 56.6944L28.8889 71.2292ZM36.1111 71.2292L61.3889 56.6944C62.5324 56.0324 63.4201 55.1597 64.0521 54.0764C64.684 52.9931 65 51.7894 65 50.4653V21.4861L36.1111 38.1875V71.2292ZM50.4653 21.5764L61.1181 15.3472L36.1111 0.993056C34.9676 0.331019 33.7639 0 32.5 0C31.2361 0 30.0324 0.331019 28.8889 0.993056L21.7569 5.05556L50.4653 21.5764ZM32.5 31.9583L43.2431 25.8194L14.625 9.20833L3.79167 15.4375L32.5 31.9583Z" fill="currentColor" />
                                </svg>
                            </div>
                        </div>
                        <div className="stat-card-right">
                            <span className="stat-card-title">TOTAL DE PRODUTOS</span>
                            <span className="stat-card-value">{qtdTotalProdutos}</span>
                            <span className={`stat-card-trend ${tendProdutos.classe}`}>
                                {tendProdutos.icone} {tendProdutos.valor}%
                            </span>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-card-left">
                            <div className="stat-icon-bg">
                                <svg className="stat-icon" viewBox="0 0 65 65" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M32.5 0C14.56 0 0 14.56 0 32.5C0 50.44 14.56 65 32.5 65C50.44 65 65 50.44 65 32.5C65 14.56 50.44 0 32.5 0ZM26 48.75L9.75 32.5L14.3325 27.9175L26 39.5525L50.6675 14.885L55.25 19.5L26 48.75Z" fill="currentColor" />
                                </svg>
                            </div>
                        </div>
                        <div className="stat-card-right">
                            <span className="stat-card-title">ORÇAMENTOS ENVIADOS</span>
                            <span className="stat-card-value">{qtdOrcamentosEnviados}</span>
                            <span className={`stat-card-trend ${tendOrcamentos.classe}`}>
                                {tendOrcamentos.icone} {tendOrcamentos.valor}%
                            </span>
                        </div>
                    </div>


                    <div className="stat-card">
                        <div className="stat-card-left">
                            <div className="stat-icon-bg">
                                <svg className="stat-icon" viewBox="0 0 65 65" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M0.0618137 30.9598C-0.227783 33.0757 0.503046 35.3014 2.17908 36.8649L29.7195 62.5099C32.4712 65.0769 36.7995 64.9508 39.3665 62.1991L62.7028 37.1836C65.2698 34.4319 65.0954 30.1052 62.3437 27.5382L34.85 1.8432C33.1739 0.279669 30.9029 -0.295001 28.8122 0.14068L3.50524 5.35223L0.0618137 30.9598Z" fill="currentColor" />
                                </svg>
                            </div>
                        </div>
                        <div className="stat-card-right">
                            <span className="stat-card-title">ITENS EM CARRINHOS</span>
                            <span className="stat-card-value">{qtdItensNoCarrinho}</span>
                            <span className={`stat-card-trend ${tendItens.classe}`}>
                                {tendItens.icone} {tendItens.valor}%
                            </span>
                        </div>
                    </div>

                </div>
            </section>


            <section className="adm-section">
                <h2 className="section-title">Distribuição por Categoria</h2>
                <div className="chart-box" style={{ position: 'relative', height: '400px', width: '100%' }}>
                    <canvas id="meuGraficoAPI"></canvas>
                </div>
            </section>

            <section className="adm-section">
                <h2 className="section-title">Organização de produtos por categoria</h2>
                <div className="table-responsive">
                    <table className="adm-table">
                        <thead>
                            <tr>
                                <th align="left">Categoria</th>
                                <th align="center">Total de produtos</th>
                                <th align="center">Itens no Carrinho</th>
                                <th align="right">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {dadosProdutos.map((item, index) => {
                                // GERAÇÃO AUTOMÁTICA DE STATUS BASEADO NO VOLUME DE INTERESSE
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
/* Função especifica da área de produtos da área do administrador */
function ProdutosAdmin() {
    /* Pega as informações da lista inicial lá do database.js e coloca no useState para que a tabela seja redenrizada com os dados do banco, e para que a gente possa atualizar a tela dinamicamente quando fizer alterações na lista de produtos */
    const [produtos, setProdutos] = React.useState(window.listaProdutos);

    /* FUNÇÃO PARA DELETAR PRODUTO */
    const deletarProduto = (idParaDeletar) => {
        // Exibe um alerta do navegador pedindo confirmação
        const confirmacao = window.confirm("Tem certeza que deseja excluir este produto?");

        if (confirmacao) {
            // O filter cria uma nova lista ignorando o item que tem o ID igual ao que queremos deletar
            const novaLista = produtos.filter(produto => produto.id !== idParaDeletar);

            // Avisa o React para atualizar a tela com a nova lista
            setProdutos(novaLista);
        }
    };

    /* --- FUNÇÃO PARA ADICIONAR PRODUTO --- */
    const adicionarProduto = () => {
        // Cria um produto genérico para teste
        const novoId = "#" + String(produtos.length + 1).padStart(3, '0'); // Gera um ID tipo #011, mantendo formato de 3 digitos

        const novoProduto = {
            id: novoId,
            nome: "Novo Produto Teste",
            img: "img/nova_logo-central_da_estampa.jpg",
            desc: "Lorem ipsum",
            tamanho: "Único",
            cor: "Padrão",
            categoria: "Lançamentos"
        };

        // Cria uma nova lista pegando tudo que já existia e colocando o novo no final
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
                            {/* O map é feito sobre 'produtos' (estado local), não sobre window.listaProdutos. */}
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
                                            <svg className="action-icon edit-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor">
                                                <path d="M200-200h57l359-359-57-57-359 359v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z" />
                                            </svg>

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

/*================ RENDERIZAÇÃO ================*/
/* - Só funciona se a div no HTML existir
- O React não monta o que não encontra. (por conta do if)*/
/* --- Renderiza o Login --- */
const loginContainer = document.getElementById('login-root');
if (loginContainer) {
    const rootLogin = ReactDOM.createRoot(loginContainer);
    rootLogin.render(<LoginAdmin />);
}

/* --- Renderiza as Estatísticas --- */
const estatisticasContainer = document.getElementById('admin-root');
if (estatisticasContainer) {
    const rootEstatisticas = ReactDOM.createRoot(estatisticasContainer);
    rootEstatisticas.render(<EstatisticasAdmin />);
}

/* --- Renderiza os Produtos --- */
const produtosContainer = document.getElementById('admin-produtos-root');
if (produtosContainer) {
    const rootProdutos = ReactDOM.createRoot(produtosContainer);
    rootProdutos.render(<ProdutosAdmin />);
}