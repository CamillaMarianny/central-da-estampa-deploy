import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import { api } from "../../services/api";

// Esta tela usa um conteúdo mais estreito
const CLASSE = "conteudo conteudo--estreito";

export default function AdminConfiguracoes() {
    const [config, setConfig] = useState(null);   // dados da loja
    const [conta, setConta] = useState(null);     // usuário logado
    const [erro, setErro] = useState("");
    const [aviso, setAviso] = useState("");       // "Alterações salvas!"
    const [salvando, setSalvando] = useState(false);
    const [versao, setVersao] = useState(0);      // recria o formulário depois de salvar

    // Busca os dados da loja e do usuário logado
    useEffect(() => {
        Promise.all([api.buscarConfiguracao(), api.verificarAdmin()])
            .then(([c, u]) => {
                setConfig(c);
                setConta(u);
            })
            .catch(() => setErro("Não foi possível carregar as configurações."));
    }, []);

    // O Layout fica em volta para a sidebar não sumir
    if (erro && !config) return <AdminLayout classeConteudo={CLASSE}><p>{erro}</p></AdminLayout>;
    if (!config) return <AdminLayout classeConteudo={CLASSE}><p>Carregando...</p></AdminLayout>;

    // Envia os valores digitados para o Django
    async function salvar(evento) {
        evento.preventDefault(); // não recarrega a página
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
            setConfig(salvo);                 // o Django devolve o WhatsApp já padronizado
            setVersao((v) => v + 1);
            setAviso("Alterações salvas!");
        } catch (e) {
            setErro(e.message);
        } finally {
            setSalvando(false);
        }
    }

    return (
        <AdminLayout classeConteudo={CLASSE}>
            <header className="topo">
                <div>
                    <h1>Configurações</h1>
                    <p>Ajuste os dados da loja e do seu acesso</p>
                </div>
            </header>

            {/* key = versao: depois de salvar, o formulário recomeça com os valores novos.
                O botão "Cancelar" (type="reset") volta para o último valor salvo. */}
            <form key={versao} onSubmit={salvar} style={{ display: "flex", flexDirection: "column", gap: 24 }}>

                {/* ----- Contato da loja (aparece no rodapé do site) ----- */}
                <section className="caixa" aria-labelledby="t-contato">
                    <div>
                        <h2 id="t-contato">Contato da loja</h2>
                        <p className="caixa__ajuda">Estas informações aparecem no rodapé do site.</p>
                    </div>

                    <div className="campo">
                        <label htmlFor="whatsapp">WhatsApp que recebe os pedidos *</label>
                        <input
                            id="whatsapp" name="whatsapp" type="tel" required
                            placeholder="(61) 90000-0000"
                            defaultValue={config.whatsapp}
                        />
                        <small>Com DDD. Os resumos enviados pelos clientes chegam neste número.</small>
                    </div>

                    <div className="linha">
                        <div className="campo">
                            <label htmlFor="email">E-mail</label>
                            <input id="email" name="email" type="email" defaultValue={config.email} />
                        </div>
                        <div className="campo">
                            <label htmlFor="horario">Horário de atendimento</label>
                            <input id="horario" name="horario" type="text" defaultValue={config.horario} />
                        </div>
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
                        <textarea id="saudacao" name="saudacao" rows={3} defaultValue={config.saudacao} />
                        <small>Depois dela, o site adiciona os itens, o total estimado e o nome do cliente.</small>
                    </div>
                </section>

                {/* ----- Dados de acesso ao painel (só leitura) ----- */}
                <section className="caixa" aria-labelledby="t-conta">
                    <div>
                        <h2 id="t-conta">Minha conta</h2>
                        <p className="caixa__ajuda">Dados de acesso ao painel.</p>
                    </div>
                    <div className="linha">
                        <div className="campo">
                            <label htmlFor="nome">Usuário</label>
                            <input id="nome" type="text" readOnly value={conta?.username ?? ""} />
                        </div>
                        <div className="campo">
                            <label htmlFor="login">E-mail de acesso</label>
                            <input id="login" type="email" readOnly value={conta?.email ?? ""} />
                        </div>
                    </div>
                    <small>Para trocar usuário, e-mail ou senha, use o painel do Django (/admin/ no endereço do back-end).</small>
                </section>

                {erro && <p role="alert">{erro}</p>}
                {aviso && <p role="status">{aviso}</p>}

                <div className="rodape-form" style={{ background: "none", border: 0, padding: 0 }}>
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