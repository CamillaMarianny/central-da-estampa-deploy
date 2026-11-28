import Layout from "../../components/admin/AdminLayout";
import Icone from "../../components/admin/AdminIcone";
import { categoriasDashboard } from "../../data/adminDados";

// Números do topo (troque os 0 pelos valores reais da API)
const cartoes = [
    { titulo: "PRODUTOS CADASTRADOS", icone: "produtos", valor: 0 },
    { titulo: "PEDIDOS ENVIADOS NO MÊS", icone: "check", valor: 0 },
    { titulo: "ITENS PEDIDOS NO MÊS", icone: "carrinho", valor: 0 },
];

// Demanda "Média" vira a classe "selo--media", e assim por diante
const classeDoSelo = { Alta: "alta", Média: "media", Baixa: "baixa" };

export default function Dashboard() {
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