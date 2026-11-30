import { useEffect, useState } from "react";
import Layout from "../../components/admin/AdminLayout";
import Icone from "../../components/admin/AdminIcone";
import { api } from "../../services/api";

// Demanda "Média" vira a classe "selo--media", e assim por diante
const classeDoSelo = { Alta: "alta", Média: "media", Baixa: "baixa" };

// Se o Django usar paginação, a lista vem dentro de "results"
const lista = (d) => d.results ?? d;

export default function Dashboard() {
    const [produtos, setProdutos] = useState([]);
    const [solicitacoes, setSolicitacoes] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    // Busca os dados no Django quando a página abre
    useEffect(() => {
        Promise.all([api.listarProdutos(), api.listarSolicitacoes()])
            .then(([p, s]) => {
                setProdutos(lista(p));
                setSolicitacoes(lista(s));
            })
            .catch(() => setErro("Não foi possível carregar os dados."))
            .finally(() => setCarregando(false));
    }, []);

    // O Layout fica em volta para a sidebar não sumir
    if (carregando) return <Layout><p>Carregando...</p></Layout>;
    if (erro) return <Layout><p>{erro}</p></Layout>;

    // Só os pedidos do mês atual
    const agora = new Date();
    const doMes = solicitacoes.filter((s) => {
        const d = new Date(s.data_solicitacao);
        return d.getMonth() === agora.getMonth() && d.getFullYear() === agora.getFullYear();
    });
    const itensDoMes = doMes.flatMap((s) => s.itens);

    // Números do topo
    const cartoes = [
        { titulo: "PRODUTOS CADASTRADOS", icone: "produtos", valor: produtos.length },
        { titulo: "PEDIDOS ENVIADOS NO MÊS", icone: "check", valor: doMes.length },
        { titulo: "ITENS PEDIDOS NO MÊS", icone: "carrinho", valor: itensDoMes.length },
    ];

    // Descobre a categoria de cada produto pelo id
    const categoriaDoProduto = Object.fromEntries(
        produtos.map((p) => [p.id, p.categoria_nome])
    );

    // Conta quantos itens foram pedidos por categoria (começa com 0 em todas)
    const contagem = {};
    produtos.forEach((p) => {
        contagem[p.categoria_nome] = contagem[p.categoria_nome] || 0;
    });
    itensDoMes.forEach((i) => {
        const nome = categoriaDoProduto[i.produto];
        if (nome) contagem[nome] += 1;
    });
    const maior = Math.max(1, ...Object.values(contagem));

    // Monta a lista que o gráfico e a tabela usam
    const categoriasDashboard = Object.entries(contagem).map(([nome, qtd]) => ({
        nome,
        qtd,
        valor: Math.round((qtd / maior) * 100), // tamanho da barra (0 a 100)
        demanda: qtd === 0 ? "Baixa" : qtd / maior > 0.66 ? "Alta" : qtd / maior > 0.33 ? "Média" : "Baixa",
    }));

    return (
        <Layout>
            <header className="topo">
                <div>
                    <h1>Visão geral</h1>
                    <p>Resumo da loja no período selecionado</p>
                </div>
                <div className="topo__acoes">
                    <label htmlFor="periodo">Período</label>
                    <select id="periodo">
                        <option>Este mês</option>
                        <option>Últimos 3 meses</option>
                        <option>Este ano</option>
                    </select>
                    <button type="button" className="botao botao--laranja">Exportar CSV</button>
                </div>
            </header>

            {/* Números principais */}
            <section className="cartoes" aria-label="Indicadores">
                {cartoes.map((c) => (
                    <div className="cartao" key={c.titulo}>
                        <div className="cartao__icone"><Icone nome={c.icone} tamanho={26} /></div>
                        <div>
                            <div className="cartao__titulo">{c.titulo}</div>
                            <div className="cartao__valor">{c.valor}</div>
                            <div className="cartao__comparacao">0,0% vs. mês anterior</div>
                        </div>
                    </div>
                ))}
            </section>

            {/* Gráfico: a largura de cada barra vem da variável --valor (de 0% a 100%) */}
            <section className="caixa">
                <div>
                    <h2>Pedidos por categoria</h2>
                    <p className="caixa__ajuda">Itens pedidos no período (dados de exemplo)</p>
                </div>
                <ul className="barras">
                    {categoriasDashboard.map((c) => (
                        <li className="barra" key={c.nome}>
                            <span>{c.nome}</span>
                            <div className="barra__trilho">
                                <div className="barra__preenchida" style={{ "--valor": `${c.valor}%` }} />
                            </div>
                            <span className="barra__numero">{c.valor}</span>
                        </li>
                    ))}
                </ul>
            </section>

            {/* Tabela de categorias */}
            <section className="caixa">
                <div>
                    <h2>Categorias</h2>
                    <p className="caixa__ajuda">Demanda: nível de procura da categoria no período</p>
                </div>
                <div className="tabela-rolagem">
                    <table>
                        <thead>
                            <tr>
                                <th>Categoria</th>
                                <th className="num">Total de produtos</th>
                                <th className="num">Pedidos no mês</th>
                                <th className="centro">Demanda</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categoriasDashboard.map((c) => (
                                <tr key={c.nome}>
                                    <td><strong>{c.nome}</strong></td>
                                    <td className="num">0</td>
                                    <td className="num">0</td>
                                    <td className="centro">
                                        <span className={`selo selo--${classeDoSelo[c.demanda]}`}>{c.demanda}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </Layout>
    );
}