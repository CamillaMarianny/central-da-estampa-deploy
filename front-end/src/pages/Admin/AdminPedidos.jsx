import { useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import {
    pedidosExemplo, formatarNumeroPedido, montarTextoPedido,
} from "../../data/adminDados";

export default function AdminPedidos() {
    // Lista de pedidos (por enquanto vem dos dados de exemplo; depois, da API)
    const [pedidos, setPedidos] = useState(pedidosExemplo);
    const [selecionadoId, setSelecionadoId] = useState(pedidosExemplo[0].id);
    const [busca, setBusca] = useState("");
    const [copiado, setCopiado] = useState(false);

    // Pedido que aparece no painel da direita
    const pedido = pedidos.find((p) => p.id === selecionadoId);

    // Só mostra os pedidos que combinam com a busca (nº ou cliente)
    const pedidosVisiveis = pedidos.filter((p) =>
        `${formatarNumeroPedido(p.id)} ${p.cliente}`.toLowerCase().includes(busca.toLowerCase())
    );

    // Alterna entre "Enviado" e "Atendido"
    function alternarAtendido() {
        // AQUI: salve a nova situação no back-end
        setPedidos((lista) =>
            lista.map((p) =>
                p.id === pedido.id
                    ? { ...p, situacao: p.situacao === "Atendido" ? "Enviado" : "Atendido" }
                    : p
            )
        );
    }

    // Copia o resumo para a área de transferência e mostra "Copiado!" por 2 segundos
    async function copiarResumo() {
        await navigator.clipboard.writeText(montarTextoPedido(pedido));
        setCopiado(true);
        setTimeout(() => setCopiado(false), 2000);
    }

    return (
        <AdminLayout>
            <header className="topo">
                <div>
                    <h1>Pedidos enviados</h1>
                    <p>Registro dos resumos enviados ao WhatsApp da loja. A compra é finalizada na conversa.</p>
                </div>
                {/* AQUI: gere o CSV com os pedidos */}
                <button type="button" className="botao botao--laranja">Exportar CSV</button>
            </header>

            <div className="pedidos-area">
                {/* ----- Lista de pedidos ----- */}
                <section className="caixa pedidos-area__lista" aria-label="Lista de pedidos">
                    <div className="filtros">
                        <label className="so-leitor" htmlFor="busca-pedido">Buscar pedido</label>
                        <input
                            id="busca-pedido" type="search" placeholder="Buscar por nº ou cliente"
                            value={busca} onChange={(e) => setBusca(e.target.value)}
                        />

                        <label className="so-leitor" htmlFor="periodo">Período</label>
                        <select id="periodo">
                            <option>Este mês</option>
                            <option>Últimos 3 meses</option>
                            <option>Este ano</option>
                        </select>
                    </div>

                    <div className="tabela-rolagem">
                        <table style={{ minWidth: 480 }}>
                            <thead>
                                <tr>
                                    <th>Pedido</th>
                                    <th>Data</th>
                                    <th>Cliente</th>
                                    <th className="num">Itens</th>
                                    <th className="centro">Situação</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pedidosVisiveis.map((p) => {
                                    const ativo = p.id === selecionadoId;
                                    return (
                                        <tr key={p.id} className={ativo ? "linha-ativa" : undefined}>
                                            <td>
                                                {/* O número é um botão: clicar abre o resumo no painel ao lado */}
                                                <button
                                                    type="button" className="link-pedido"
                                                    aria-current={ativo ? "true" : undefined}
                                                    onClick={() => setSelecionadoId(p.id)}
                                                >
                                                    {formatarNumeroPedido(p.id)}
                                                </button>
                                            </td>
                                            <td className="suave num">{p.data}</td>
                                            <td>{p.cliente}</td>
                                            <td className="num">{p.itens.reduce((soma, i) => soma + i.qtd, 0)}</td>
                                            <td className="centro">
                                                {/* "Enviado" vira selo--enviado, "Atendido" vira selo--atendido */}
                                                <span className={`selo selo--${p.situacao.toLowerCase()}`}>{p.situacao}</span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* ----- Resumo do pedido selecionado (o que o cliente enviou) ----- */}
                <aside className="caixa pedidos-area__resumo" aria-label="Resumo do pedido selecionado">
                    <div>
                        <h2>Pedido {formatarNumeroPedido(pedido.id)}</h2>
                        <p className="caixa__ajuda">
                            Enviado em {pedido.data} às {pedido.hora} por {pedido.cliente}
                        </p>
                    </div>

                    <ul className="itens-pedido">
                        {pedido.itens.map((i) => (
                            <li key={i.nome}>
                                <strong>{i.nome}</strong>
                                <span>Tamanho {i.tamanho} · Cor {i.cor} · Qtd. {i.qtd}</span>
                            </li>
                        ))}
                    </ul>

                    <div>
                        <div className="subtitulo">Observação do cliente</div>
                        <p className="suave" style={{ fontSize: 14 }}>{pedido.observacao || "[Sem observação]"}</p>
                    </div>

                    <div className="painel-botoes">
                        {/* Só abre o WhatsApp se você guardar o telefone do cliente */}
                        <a
                            className="botao botao--azul" target="_blank" rel="noreferrer"
                            href={pedido.telefone ? `https://wa.me/${pedido.telefone}` : "#"}
                        >
                            Abrir conversa no WhatsApp
                        </a>
                        <div className="painel-botoes__linha">
                            <button type="button" className="botao botao--claro" onClick={copiarResumo}>
                                {copiado ? "Copiado!" : "Copiar resumo"}
                            </button>
                            <button type="button" className="botao botao--claro" onClick={alternarAtendido}>
                                {pedido.situacao === "Atendido" ? "Desmarcar atendido" : "Marcar como atendido"}
                            </button>
                        </div>
                    </div>
                </aside>
            </div>
        </AdminLayout>
    );
}