import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../css/pages/resumoPedido.css';
import { api } from '../services/api';

// Valores usados se a API não responder
const LOJA_PADRAO = {
    whatsapp: '5561993401162',
    saudacao: 'Olá, Central da Estampa! Gostaria de finalizar o seguinte pedido montado pelo site:',
};

// URL-base da API configurada nas variáveis de ambiente do Vite.
const API_URL = (
    import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'
).replace(/\/+$/, '');

// Formata valores recebidos da API para exibição em reais.
const moeda = (valor) => `R$ ${Number(valor || 0).toFixed(2).replace('.', ',')}`;

// Mostra em negrito os trechos delimitados por asteriscos.
function comNegrito(texto) {
    return texto.split(/(\*[^*\n]+\*)/g).map((parte, i) =>
        parte.startsWith('*') && parte.endsWith('*') && parte.length > 2
            ? <strong key={i}>{parte.slice(1, -1)}</strong>
            : parte
    );
}

// Apresenta o carrinho e registra a solicitação com valores calculados pela API.
export default function ResumoPedido() {
    const {
        itens,
        removerDoCarrinho,
        alterarQuantidade,
        limparCarrinho,
        resumoPedido,
        resumoCarregando,
        erroResumo,
    } = useCart();

    // WhatsApp e saudação configurados no painel
    const [loja, setLoja] = useState(LOJA_PADRAO);

    useEffect(() => {
        api.buscarConfiguracao()
            .then((c) => setLoja({
                whatsapp: c.whatsapp || LOJA_PADRAO.whatsapp,
                saudacao: c.saudacao || LOJA_PADRAO.saudacao,
            }))
            .catch(() => { /* mantém os valores padrão */ });
    }, []);

    // Dados de identificação do cliente.
    const [nome, setNome] = useState('');
    const [telefone, setTelefone] = useState('');
    const [email, setEmail] = useState('');
    const [observacao, setObservacao] = useState('');

    // Controla o envio e apresenta mensagens de erro.
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState('');

    // Guarda o link do WhatsApp e o identificador da solicitação criada.
    const [linkEnviado, setLinkEnviado] = useState(null);
    const [solicitacaoId, setSolicitacaoId] = useState(null);

    // Monta a mensagem formatada para leitura rápida no WhatsApp.
    function montarMensagem(resumo, idSolicitacao = null) {
        if (!resumo) return '';

        const linhas = [
            loja.saudacao,
            '',
        ];

        if (idSolicitacao) {
            linhas.push(`*SOLICITAÇÃO #${idSolicitacao}*`);
            linhas.push('────────────────────');
        }

        linhas.push('*ITENS DO PEDIDO*');

        itens.forEach((item, index) => {
            const itemCalculado = resumo.itens?.[index];
            const detalhes = [
                item.tamanho ? `Tam: ${item.tamanho}` : '',
                item.cor ? `Cor: ${item.cor}` : '',
                item.modelo ? `Modelo: ${item.modelo}` : '',
                item.material ? `Material: ${item.material}` : '',
            ].filter(Boolean);

            linhas.push('');
            linhas.push(`*${index + 1}. ${item.nome}*`);
            if (detalhes.length > 0) {
                linhas.push(`• ${detalhes.join(' | ')}`);
            }

            if (itemCalculado) {
                linhas.push(
                    `• Qtd: *${item.quantidade} un* × ${moeda(itemCalculado.preco_unitario)} = *${moeda(itemCalculado.subtotal)}*`
                );
                if (Number(itemCalculado.desconto) > 0) {
                    linhas.push(`• Desconto: -${moeda(itemCalculado.desconto)}`);
                }
            } else {
                linhas.push(`• Qtd: *${item.quantidade} un*`);
            }
        });

        linhas.push('');
        linhas.push('────────────────────');
        linhas.push('*RESUMO DE VALORES*');
        linhas.push(`• Subtotal: ${moeda(resumo.subtotal)}`);
        if (Number(resumo.desconto) > 0) {
            linhas.push(`• Desconto: -${moeda(resumo.desconto)}`);
        }
        linhas.push(
            `• Frete: ${moeda(resumo.frete)}${resumo.frete_observacao ? ` (${resumo.frete_observacao})` : ''}`
        );
        linhas.push(`*TOTAL ESTIMADO: ${moeda(resumo.total)}*`);

        linhas.push('');
        linhas.push('────────────────────');
        linhas.push('*DADOS DO CLIENTE*');
        linhas.push(`• Nome: ${nome.trim() || 'Não informado'}`);
        linhas.push(`• Telefone: ${telefone.trim() || 'Não informado'}`);
        if (email.trim()) linhas.push(`• E-mail: ${email.trim()}`);

        if (observacao.trim()) {
            linhas.push('');
            linhas.push('*OBSERVAÇÕES*');
            linhas.push(observacao.trim());
        }

        linhas.push('');
        linhas.push('_Fico no aguardo para combinarmos a arte da estampa e os detalhes finais!_');

        return linhas.join('\n');
    }

    const mensagem = montarMensagem(resumoPedido);

    // Prepara os dados do carrinho sem enviar preços ou totais calculados no navegador.
    function montarItensParaAPI() {
        return itens.map((item) => {
            // O backend exige o ID de um produto existente no banco.
            if (!item.produtoId) {
                throw new Error(
                    `O produto "${item.nome}" não possui um identificador válido. Remova-o do carrinho e adicione-o novamente pela página do produto.`
                );
            }

            // Características que não possuem campos próprios no modelo
            // são preservadas nas observações de personalização.
            const detalhes = [
                item.modelo ? `Modelo: ${item.modelo}` : '',
                item.material ? `Material: ${item.material}` : '',
            ].filter(Boolean);

            return {
                produto: item.produtoId,
                quantidade: item.quantidade,
                tamanho: item.tamanho || '',
                cor: item.cor || '',
                observacoes_personalizacao: [
                    ...detalhes,
                    observacao.trim(),
                ].filter(Boolean).join('\n'),
                referencia_arte: '',
            };
        });
    }

    // Registra a solicitação no backend antes de encaminhar o cliente ao WhatsApp.
    async function enviar(evento) {
        evento.preventDefault();

        if (itens.length === 0 || carregando) return;

        if (!resumoPedido || resumoCarregando) {
            setErro(erroResumo || 'Aguarde o cálculo do resumo pela API antes de enviar.');
            return;
        }

        setErro('');

        if (!API_URL) {
            setErro('A URL da API não está configurada. Verifique a variável VITE_API_URL.');
            return;
        }

        // Abre uma aba vazia durante o clique do usuário para evitar
        // que o navegador bloqueie a abertura posterior do WhatsApp.
        const janelaWhatsApp = window.open('about:blank', '_blank');

        try {
            setCarregando(true);

            const dadosSolicitacao = {
                cliente: {
                    nome: nome.trim(),
                    telefone: telefone.trim(),
                    email: email.trim() || null,
                },
                observacoes: observacao.trim(),
                itens: montarItensParaAPI(),
            };

            const resposta = await fetch(`${API_URL}/solicitacoes-orcamento/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify(dadosSolicitacao),
            });

            // Lê a resposta da API para identificar possíveis erros de validação.
            const dadosResposta = await resposta.json().catch(() => ({}));

            if (!resposta.ok) {
                throw new Error(
                    dadosResposta.detail ||
                    JSON.stringify(dadosResposta) ||
                    `Não foi possível registrar a solicitação (HTTP ${resposta.status}).`
                );
            }

            // A solicitação só é considerada registrada após a confirmação da API.
            setSolicitacaoId(dadosResposta.id);

            // Monta o link do WhatsApp com o número da solicitação registrada.
            const resumoFinal = dadosResposta.total != null ? dadosResposta : resumoPedido;
            const mensagemFinal = montarMensagem(resumoFinal, dadosResposta.id);
            const url = `https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(mensagemFinal)}`;

            // Se a aba foi aberta, direciona para o WhatsApp.
            if (janelaWhatsApp) {
                janelaWhatsApp.opener = null;
                janelaWhatsApp.location.href = url;
            }

            setLinkEnviado(url);

            // Esvazia o carrinho somente depois que a API confirma o cadastro.
            limparCarrinho?.();

        } catch (erroEnvio) {
            // Fecha a aba vazia caso o cadastro não tenha sido concluído.
            if (janelaWhatsApp && !janelaWhatsApp.closed) {
                janelaWhatsApp.close();
            }

            console.error('Erro ao registrar solicitação:', erroEnvio);
            setErro(
                erroEnvio.message ||
                'Não foi possível registrar sua solicitação. Tente novamente.'
            );
        } finally {
            setCarregando(false);
        }
    }

    // Depois do envio: a solicitação já foi registrada no banco.
    if (linkEnviado) {
        return (
            <main className="resumo-pedido">
                <div className="resumo-pedido__conteudo">
                    <h1 className="resumo-pedido__titulo">Solicitação registrada!</h1>

                    <div className="resumo-pedido__bloco resumo-pedido__vazio">
                        <p>
                            Sua solicitação de orçamento foi registrada com sucesso.
                        </p>

                        <p>
                            <strong>Número da solicitação: #{solicitacaoId}</strong>
                        </p>

                        <p>
                            Falta apenas enviar a mensagem na conversa do WhatsApp.
                            A loja entrará em contato para combinar a arte e os detalhes do orçamento.
                        </p>

                        <a
                            href={linkEnviado}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="resumo-pedido__enviar"
                        >
                            ABRIR O WHATSAPP NOVAMENTE
                        </a>

                        <Link to="/produtos" className="resumo-pedido__botao-claro">
                            Voltar para a loja
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    // Carrinho vazio: não há itens para enviar.
    if (itens.length === 0) {
        return (
            <main className="resumo-pedido">
                <div className="resumo-pedido__conteudo">
                    <h1 className="resumo-pedido__titulo">Resumo do pedido</h1>
                    <div className="resumo-pedido__bloco resumo-pedido__vazio">
                        <p>Seu carrinho está vazio.</p>
                        <Link to="/produtos" className="resumo-pedido__botao-claro">
                            Explore a loja
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="resumo-pedido">
            <div className="resumo-pedido__conteudo">
                <div>
                    <Link to="/produtos" className="resumo-pedido__voltar">
                        ← Continuar adicionando
                    </Link>

                    <h1 className="resumo-pedido__titulo">Resumo do pedido</h1>

                    <p className="resumo-pedido__intro">
                        Confira os itens e envie para a loja. Você não paga nada aqui:
                        a compra é finalizada na conversa pelo WhatsApp.
                    </p>
                </div>

                <div className="resumo-pedido__colunas">
                    {/* ===== Itens do carrinho ===== */}
                    <section
                        className="resumo-pedido__bloco resumo-pedido__itens"
                        aria-labelledby="rp-itens"
                    >
                        <h2 id="rp-itens">Seus itens</h2>

                        {itens.map((item, index) => (
                            <div className="resumo-pedido__item" key={index}>
                                <img
                                    src={item.imagem}
                                    alt={item.nome}
                                    className="resumo-pedido__foto"
                                />

                                <div className="resumo-pedido__info">
                                    <strong>{item.nome}</strong>

                                    <div className="resumo-pedido__etiquetas">
                                        {/* Só mostra as características que o produto tem. */}
                                        {[item.tamanho, item.cor, item.modelo, item.material]
                                            .filter(Boolean)
                                            .map((valor, i) => (
                                                <span
                                                    className="resumo-pedido__etiqueta"
                                                    key={`${valor}-${i}`}
                                                >
                                                    {valor}
                                                </span>
                                            ))}
                                    </div>

                                    {resumoPedido?.itens?.[index] ? (
                                        <div>
                                            <span>
                                                {moeda(resumoPedido.itens[index].preco_unitario)} por unidade
                                            </span>
                                            <span>
                                                Subtotal: {moeda(resumoPedido.itens[index].subtotal)}
                                            </span>
                                            {Number(resumoPedido.itens[index].desconto) > 0 && (
                                                <span>
                                                    Desconto: {moeda(resumoPedido.itens[index].desconto)}
                                                </span>
                                            )}
                                        </div>
                                    ) : (
                                        <span>{resumoCarregando ? 'Calculando valores...' : 'Valores indisponíveis'}</span>
                                    )}
                                </div>

                                <div className="resumo-pedido__controles">
                                    {alterarQuantidade ? (
                                        <div className="resumo-pedido__quantidade">
                                            <button
                                                type="button"
                                                aria-label={`Diminuir quantidade de ${item.nome}`}
                                                onClick={() =>
                                                    alterarQuantidade(index, item.quantidade - 1)
                                                }
                                            >
                                                −
                                            </button>

                                            <span>{String(item.quantidade).padStart(2, '0')}</span>

                                            <button
                                                type="button"
                                                aria-label={`Aumentar quantidade de ${item.nome}`}
                                                onClick={() =>
                                                    alterarQuantidade(index, item.quantidade + 1)
                                                }
                                            >
                                                +
                                            </button>
                                        </div>
                                    ) : (
                                        <span>Qtd: {String(item.quantidade).padStart(2, '0')}</span>
                                    )}

                                    <button
                                        type="button"
                                        className="resumo-pedido__remover"
                                        onClick={() => removerDoCarrinho(index)}
                                    >
                                        Remover
                                    </button>
                                </div>
                            </div>
                        ))}

                        <div className="resumo-pedido__total">
                            {resumoPedido ? (
                                <div>
                                    <p>Subtotal: {moeda(resumoPedido.subtotal)}</p>
                                    <p>Desconto: {moeda(resumoPedido.desconto)}</p>
                                    <p>
                                        Frete: {moeda(resumoPedido.frete)} — {resumoPedido.frete_observacao}
                                    </p>
                                    <strong>Total estimado: {moeda(resumoPedido.total)}</strong>
                                </div>
                            ) : (
                                <strong>
                                    {resumoCarregando ? 'Calculando resumo...' : 'Resumo indisponível'}
                                </strong>
                            )}
                        </div>

                        <p className="resumo-pedido__nota">
                            Os valores finais são confirmados pela loja na conversa.
                        </p>
                    </section>

                    {/* ===== Dados e envio ===== */}
                    <section
                        className="resumo-pedido__bloco resumo-pedido__envio"
                        aria-labelledby="rp-envio"
                    >
                        <h2 id="rp-envio">Para quem vamos enviar?</h2>

                        <form onSubmit={enviar} className="resumo-pedido__form">
                            <div className="resumo-pedido__campo">
                                <label htmlFor="rp-nome">Seu nome *</label>
                                <input
                                    id="rp-nome"
                                    type="text"
                                    required
                                    maxLength={150}
                                    placeholder="Como devemos te chamar?"
                                    value={nome}
                                    onChange={(e) => setNome(e.target.value)}
                                />
                            </div>

                            <div className="resumo-pedido__campo">
                                <label htmlFor="rp-telefone">Seu telefone *</label>
                                <input
                                    id="rp-telefone"
                                    type="tel"
                                    required
                                    maxLength={20}
                                    placeholder="Ex.: (61) 99999-0000"
                                    value={telefone}
                                    onChange={(e) => setTelefone(e.target.value)}
                                />
                            </div>

                            <div className="resumo-pedido__campo">
                                <label htmlFor="rp-email">E-mail (opcional)</label>
                                <input
                                    id="rp-email"
                                    type="email"
                                    maxLength={150}
                                    placeholder="seuemail@exemplo.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>

                            <div className="resumo-pedido__campo">
                                <label htmlFor="rp-obs">Observação (opcional)</label>
                                <textarea
                                    id="rp-obs"
                                    rows={3}
                                    placeholder="Ex.: preciso da camisa com a minha logo"
                                    value={observacao}
                                    onChange={(e) => setObservacao(e.target.value)}
                                />
                            </div>

                            {/* A prévia usa os valores devolvidos pela API. */}
                            <div>
                                <div className="resumo-pedido__rotulo">
                                    Mensagem que será enviada
                                </div>

                                <div className="resumo-pedido__previa">
                                    {resumoPedido
                                        ? comNegrito(mensagem)
                                        : (erroResumo || 'Aguardando o cálculo do resumo pela API...')}
                                </div>
                            </div>

                            {/* Exibe erros de comunicação ou validação da API. */}
                            {erro && (
                                <p role="alert" className="resumo-pedido__nota">
                                    {erro}
                                </p>
                            )}


                            <button
                                type="submit"
                                className="resumo-pedido__enviar"
                                disabled={carregando || resumoCarregando || !resumoPedido}
                            >
                                {carregando || resumoCarregando
                                    ? 'REGISTRANDO SOLICITAÇÃO...'
                                    : 'ENVIAR RESUMO PELO WHATSAPP'}
                            </button>

                            <p className="resumo-pedido__nota resumo-pedido__nota--centro">
                                Primeiro registraremos sua solicitação. Depois, você será
                                direcionado ao WhatsApp para enviar a mensagem à loja.
                            </p>
                        </form>
                    </section>
                </div>
            </div>
        </main>
    );
}
