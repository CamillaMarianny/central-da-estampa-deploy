import AdminLayout from "../../components/admin/AdminLayout";

export default function AdminConfiguracoes() {
    // Pega os valores digitados e entrega para o back-end
    function salvar(evento) {
        evento.preventDefault(); // não recarrega a página
        const dados = Object.fromEntries(new FormData(evento.currentTarget));
        // AQUI: envie "dados" (whatsapp, email, horario, endereco, saudacao, nome, login) para a API
        console.log("Configurações:", dados);
    }

    return (
        <AdminLayout classeConteudo="conteudo conteudo--estreito">
            <header className="topo">
                <div>
                    <h1>Configurações</h1>
                    <p>Ajuste os dados da loja e do seu acesso</p>
                </div>
            </header>

            {/* Os campos usam defaultValue: o botão "Cancelar" (type="reset") volta para o valor inicial */}
            <form onSubmit={salvar} style={{ display: "flex", flexDirection: "column", gap: 24 }}>

                {/* ----- Contato da loja (aparece no rodapé do site) ----- */}
                <section className="caixa" aria-labelledby="t-contato">
                    <div>
                        <h2 id="t-contato">Contato da loja</h2>
                        <p className="caixa__ajuda">Estas informações aparecem no rodapé do site.</p>
                    </div>

                    <div className="campo">
                        <label htmlFor="whatsapp">WhatsApp que recebe os pedidos *</label>
                        <input id="whatsapp" name="whatsapp" type="tel" placeholder="(61) 00000-0000" required />
                        <small>Os resumos enviados pelos clientes chegam neste número.</small>
                    </div>

                    <div className="linha">
                        <div className="campo">
                            <label htmlFor="email">E-mail</label>
                            <input id="email" name="email" type="email" defaultValue="estampasantos@gmail.com" />
                        </div>
                        <div className="campo">
                            <label htmlFor="horario">Horário de atendimento</label>
                            <input id="horario" name="horario" type="text" defaultValue="Segunda a Sexta das 09:30 - 17:30" />
                        </div>
                    </div>

                    <div className="campo">
                        <label htmlFor="endereco">Endereço</label>
                        <input
                            id="endereco" name="endereco" type="text"
                            defaultValue="Av. Central, 227a, 05 - Núcleo Bandeirante, Brasília - DF, 71715-070"
                        />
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
                            id="saudacao" name="saudacao" rows={3}
                            defaultValue="Olá! Gostaria de fazer um pedido pelo site:"
                        />
                        <small>Depois dela, o site adiciona os itens, o total estimado e o nome do cliente.</small>
                    </div>
                </section>

                {/* ----- Dados de acesso ao painel ----- */}
                <section className="caixa" aria-labelledby="t-conta">
                    <div>
                        <h2 id="t-conta">Minha conta</h2>
                        <p className="caixa__ajuda">Dados de acesso ao painel.</p>
                    </div>
                    <div className="linha">
                        <div className="campo">
                            <label htmlFor="nome">Nome</label>
                            <input id="nome" name="nome" type="text" defaultValue="Usuário" />
                        </div>
                        <div className="campo">
                            <label htmlFor="login">E-mail de acesso</label>
                            <input id="login" name="login" type="email" />
                        </div>
                    </div>
                    <div>
                        {/* AQUI: abra a tela ou o popup de troca de senha */}
                        <button type="button" className="botao botao--claro">Alterar senha</button>
                    </div>
                </section>

                <div className="rodape-form" style={{ background: "none", border: 0, padding: 0 }}>
                    <div className="rodape-form__botoes">
                        <button type="reset" className="botao botao--claro">Cancelar</button>
                        <button type="submit" className="botao botao--azul">Salvar alterações</button>
                    </div>
                </div>
            </form>
        </AdminLayout>
    );
}
