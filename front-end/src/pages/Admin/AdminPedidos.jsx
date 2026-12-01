import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import { formatarNumeroPedido, montarTextoPedido } from "../../data/adminDados";
import { api } from "../../services/api";

// Se o Django usar paginação, a lista vem dentro de "results"
const lista = (d) => d.results ?? d;

// Texto e classe do selo para cada status do Django (reaproveita as classes do CSS)
const STATUS = {
    pendente: { texto: "Enviado", classe: "enviado" },
    em_atendimento: { texto: "Em atendimento", classe: "enviado" },
    finalizada: { texto: "Atendido", classe: "atendido" },
    cancelada: { texto: "Cancelada", classe: "neutro" },
};

// O WhatsApp precisa do código do país: se o telefone não começa com 55, adiciona
const numeroWhatsapp = (tel) => (tel.startsWith("55") && tel.length >= 12 ? tel : `55${tel}`);

// Transforma a solicitação do Django no formato que a tela usa
function converter(s, nomesProdutos) {
    const quando = new Date(s.data_solicitacao);
    return {
        id: s.id,
        data: quando.toLocaleDateString("pt-BR"),
        hora: quando.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
        cliente: s.cliente?.nome ?? "",
        telefone: (s.cliente?.telefone ?? "").replace(/\D/g, ""), // só números
        observacao: s.observacoes ?? "",
        status: s.status,
        itens: (s.itens ?? []).map((i) => ({
            id: i.id,
            nome: nomesProdutos[i.produto] ?? `Produto #${i.produto}`,
            tamanho: i.tamanho || "-",
            cor: i.cor || "-",
            quantidade: i.quantidade,
            // O site público guarda Modelo e Material dentro de observacoes_personalizacao
            detalhes: (i.observacoes_personalizacao ?? "")
                .split("\n")
                .filter((l) => l.startsWith("Modelo:") || l.startsWith("Material:"))
                .join(" · "),
        })),
    };
}

export default function AdminPedidos() {
    const [pedidos, setPedidos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    const [selecionadoId, setSelecionadoId] = useState(null);
    const [busca, setBusca] = useState("");
    const [copiado, setCopiado] = useState(false);

    // Busca pedidos e produtos (para trocar o id do produto pelo nome)
    useEffect(() => {
        Promise.all([api.listarSolicitacoes(), api.listarProdutos()])
            .then(([s, p]) => {
                const nomes = Object.fromEntries(lista(p).map((x) => [x.id, x.nome]));
                const convertidos = lista(s)
                    .map((x) => converter(x, nomes))
                    .sort((a, b) => b.id - a.id); // o mais novo primeiro
                setPedidos(convertidos);
            })
            .catch(() => setErro("Não foi possível carregar os pedidos."))
            .finally(() => setCarregando(false));
    }, []);

    // O Layout fica em volta para a sidebar não sumir
    if (carregando) return <AdminLayout><p>Carregando...</p></AdminLayout>;
    if (erro) return <AdminLayout><p>{erro}</p></AdminLayout>;

    // Pedido que aparece no painel da direita (se nenhum foi clicado, usa o primeiro)
    const pedido = pedidos.find((p) => p.id === selecionadoId) ?? pedidos[0];

    if (!pedido) {
        return (
            <AdminLayout>
                <header className="topo">
                    <div>
                        <h1>Pedidos enviados</h1>
                        <p>Nenhum pedido recebido ainda.</p>
                    </div>
                </header>
            </AdminLayout>
        );
    }

    // Só mostra os pedidos que combinam com a busca (nº ou cliente)
    const pedidosVisiveis = pedidos.filter((p) =>
        `${formatarNumeroPedido(p.id)} ${p.cliente}`.toLowerCase().includes(busca.toLowerCase())
    );

    // Alterna entre "Atendido" (finalizada) e "Enviado" (pendente), salvando no Django
    async function alternarAtendido() {
        const novoStatus = pedido.status === "finalizada" ? "pendente" : "finalizada";

        try {
            await api.atualizarSolicitacao(pedido.id, { status: novoStatus });
            setPedidos((l) => l.map((p) => (p.id === pedido.id ? { ...p, status: novoStatus } : p)));
        } catch {
            alert("Não foi possível atualizar a situação do pedido.");
        }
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
                {/* Ainda sem função: o CSV fica para depois */}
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

                        {/* Ainda só visual: não filtra por período */}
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
                                    const ativo = p.id === pedido.id;
                                    const selo = STATUS[p.status] ?? STATUS.pendente;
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
                                            <td className="num">{p.itens.reduce((soma, i) => soma + i.quantidade, 0)}</td>
                                            <td className="centro">
                                                <span className={`selo selo--${selo.classe}`}>{selo.texto}</span>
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
                            <li key={i.id}>
                                <strong>{i.nome}</strong>
                                <span>Tamanho {i.tamanho} · Cor {i.cor} · Qtd. {i.quantidade}</span>
                                {i.detalhes && <span>{i.detalhes}</span>}
                            </li>
                        ))}
                    </ul>

                    <div>
                        <div className="subtitulo">Observação do cliente</div>
                        <p className="suave" style={{ fontSize: 14 }}>{pedido.observacao || "[Sem observação]"}</p>
                    </div>

                    <div className="painel-botoes">
                        <a
                            className="botao botao--azul" target="_blank" rel="noreferrer"
                            href={pedido.telefone ? `https://wa.me/${numeroWhatsapp(pedido.telefone)}` : undefined}
                        >
                            Abrir conversa no WhatsApp
                        </a>
                        <div className="painel-botoes__linha">
                            <button type="button" className="botao botao--claro" onClick={copiarResumo}>
                                {copiado ? "Copiado!" : "Copiar resumo"}
                            </button>
                            <button type="button" className="botao botao--claro" onClick={alternarAtendido}>
                                {pedido.status === "finalizada" ? "Desmarcar atendido" : "Marcar como atendido"}
                            </button>
                        </div>
                    </div>
                </aside>
            </div>
        </AdminLayout>
    );
}