import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import { api } from "../../services/api";

// Esta tela usa um conteúdo mais estreito
const CLASSE = "conteudo conteudo--estreito";

export default function AdminConfiguracoes() {
    const [config, setConfig] = useState(null);   // dados da loja
    const [conta, setConta] = useState(null);     // usuário logado
    const [saudacaoPrevia, setSaudacaoPrevia] = useState("");
    const [erro, setErro] = useState("");
    const [aviso, setAviso] = useState("");       // "Alterações salvas!"
    const [salvando, setSalvando] = useState(false);
    const [versao, setVersao] = useState(0);      // recria o formulário depois de salvar

    // Busca os dados da loja e do usuário logado
    useEffect(() => {
        Promise.all([api.buscarConfiguracao(), api.verificarAdmin()])
            .then(([c, u]) => {
                setConfig(c);
                setSaudacaoPrevia(c.saudacao || "");
                setConta(u);
            })
            .catch(() => setErro("Não foi possível carregar as configurações."));
    }, []);

    // O Layout fica em volta para a sidebar não sumir
    if (erro && !config) return <AdminLayout classeConteudo={CLASSE}><p className="alerta">{erro}</p></AdminLayout>;
    if (!config) return <AdminLayout classeConteudo={CLASSE}><p>Carregando...</p></AdminLayout>;

    // Envia os valores digitados para o Django
    async function salvar(evento) {
        evento.preventDefault();
        setSalvando(true);
        setErro("");
        setAviso("");

        const form = new FormData(evento.currentTarget);
        const dados = {
            whatsapp: form.get("whatsapp").trim(),
            email: form.get("email").trim(),
            horario: form.get("horario").trim(),
            endereco: form.get("endereco").trim(),
            saudacao: form.get("saudacao").trim(),
        };

        try {
            const salvo = await api.atualizarConfiguracao(dados);
            setConfig(salvo);
            setSaudacaoPrevia(salvo.saudacao || "");
            setVersao((v) => v + 1);
            setAviso("Alterações salvas com sucesso!");
        } catch (e) {
            setErro(e.message || "Não foi possível salvar as alterações.");
        } finally {
            setSalvando(false);
        }
    }

    const numerosWhats = String(config.whatsapp || "").replace(/\D/g, "");
    const linkTesteWhats = numerosWhats
        ? `https://wa.me/${numerosWhats}?text=${encodeURIComponent(saudacaoPrevia || config.saudacao || "")}`
        : null;

    return (
        <AdminLayout classeConteudo={CLASSE}>
            <header className="topo">
                <div>
                    <h1>Configurações</h1>
                    <p>Ajuste os dados da loja e visualize as informações do seu acesso</p>
                </div>
            </header>

            {erro && <div className="alerta" role="alert">{erro}</div>}
            {aviso && <div className="alerta alerta--sucesso" role="status">{aviso}</div>}

            <form
                key={versao}
                onSubmit={salvar}
                onReset={() => setSaudacaoPrevia(config.saudacao || "")}
                className="config-form"
            >
                {/* ----- Contato da loja (aparece no rodapé e botões do site) ----- */}
                <section className="caixa" aria-labelledby="t-contato">
                    <div>
                        <h2 id="t-contato">Contato da loja</h2>
                        <p className="caixa__ajuda">Estas informações aparecem no rodapé e nos botões do site.</p>
                    </div>

                    <div className="linha">
                        <div className="campo campo--grande">
                            <label htmlFor="whatsapp">WhatsApp que recebe os pedidos *</label>
                            <input
                                id="whatsapp"
                                name="whatsapp"
                                type="tel"
                                required
                                placeholder="(61) 90000-0000"
                                defaultValue={config.whatsapp}
                            />
                            <small>Com DDD. Os resumos enviados pelos clientes chegam neste número.</small>
                        </div>

                        <div className="campo">
                            <label htmlFor="email">E-mail</label>
                            <input id="email" name="email" type="email" defaultValue={config.email} />
                        </div>
                    </div>

                    <div className="campo">
                        <label htmlFor="horario">Horário de atendimento</label>
                        <input id="horario" name="horario" type="text" defaultValue={config.horario} />
                    </div>

                    <div className="campo">
                        <label htmlFor="endereco">Endereço</label>
                        <textarea id="endereco" name="endereco" rows={2} defaultValue={config.endereco} />
                        <small>Cada linha vira uma linha no rodapé.</small>
                    </div>
                </section>

                {/* ----- Texto que abre toda mensagem enviada ao WhatsApp ----- */}
                <section className="caixa" aria-labelledby="t-mensagem">
                    <div>
                        <h2 id="t-mensagem">Mensagem do pedido</h2>
                        <p className="caixa__ajuda">Texto que abre toda mensagem enviada ao WhatsApp.</p>
                    </div>

                    <div className="campo">
                        <label htmlFor="saudacao">Saudação inicial</label>
                        <textarea
                            id="saudacao"
                            name="saudacao"
                            rows={3}
                            defaultValue={config.saudacao}
                            onChange={(e) => setSaudacaoPrevia(e.target.value)}
                        />
                        <small>Depois dela, o site adiciona os itens, o total estimado e os dados do cliente.</small>
                    </div>

                    {saudacaoPrevia.trim() && (
                        <div className="previa-whats">
                            <span className="previa-whats__rotulo">Prévia da abertura no WhatsApp</span>
                            {saudacaoPrevia}
                        </div>
                    )}
                </section>

                {/* ----- Dados de acesso ao painel (só leitura) ----- */}
                <section className="caixa" aria-labelledby="t-conta">
                    <div>
                        <h2 id="t-conta">Minha conta</h2>
                        <p className="caixa__ajuda">Dados do administrador autenticado.</p>
                    </div>

                    <div className="linha">
                        <div className="campo">
                            <label htmlFor="conta-nome">Nome</label>
                            <input id="conta-nome" type="text" readOnly value={conta?.nome ?? conta?.username ?? ""} />
                        </div>
                        <div className="campo">
                            <label htmlFor="conta-cargo">Cargo</label>
                            <input id="conta-cargo" type="text" readOnly value={conta?.cargo ?? "Administrador"} />
                        </div>
                    </div>

                    <div className="linha">
                        <div className="campo">
                            <label htmlFor="conta-usuario">Usuário</label>
                            <input id="conta-usuario" type="text" readOnly value={conta?.username ?? ""} />
                        </div>
                        <div className="campo">
                            <label htmlFor="conta-email">E-mail de acesso</label>
                            <input id="conta-email" type="email" readOnly value={conta?.email ?? ""} />
                        </div>
                    </div>

                    <small>Para trocar usuário, e-mail ou senha, acesse o painel do Django (/admin/ no endereço do back-end).</small>
                </section>

                <div className="rodape-form rodape-form--limpo">
                    {linkTesteWhats ? (
                        <a
                            href={linkTesteWhats}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="botao botao--claro"
                        >
                            Testar WhatsApp salvo
                        </a>
                    ) : (
                        <span />
                    )}

                    <div className="rodape-form__botoes">
                        <button type="reset" className="botao botao--claro">Cancelar</button>
                        <button type="submit" className="botao botao--azul" disabled={salvando}>
                            {salvando ? "Salvando..." : "Salvar alterações"}
                        </button>
                    </div>
                </div>
            </form>
        </AdminLayout>
    );
}