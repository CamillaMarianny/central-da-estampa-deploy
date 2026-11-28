import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../css/pages/resumoPedido.css';

const WHATSAPP_LOJA = '5561993401162';

// 59.9 -> "R$ 59,90"
const moeda = (valor) => `R$ ${valor.toFixed(2).replace('.', ',')}`;

// Mostra o texto entre *asteriscos* em negrito, como o WhatsApp faz
function comNegrito(texto) {
    return texto.split(/(\*[^*\n]+\*)/g).map((parte, i) =>
        parte.startsWith('*') && parte.endsWith('*') && parte.length > 2
            ? <strong key={i}>{parte.slice(1, -1)}</strong>
            : parte
    );
}

export default function ResumoPedido() {
    const { itens, removerDoCarrinho, alterarQuantidade, limparCarrinho } = useCart();
    
        const [nome, setNome] = useState('');
        const [observacao, setObservacao] = useState('');
    
        // Guarda o link do WhatsApp depois do envio (para mostrar a tela de "pedido enviado")
        const [linkEnviado, setLinkEnviado] = useState(null);
    
        const subtotal = (item) => parseFloat(item.preco) * item.quantidade;
        const total = itens.reduce((soma, item) => soma + subtotal(item), 0);

    // Mensagem final: é a MESMA que aparece na prévia e que vai para o WhatsApp
    function montarMensagem() {
        const linhas = [
            'Olá, Central da Estampa! Gostaria de finalizar o seguinte pedido montado pelo site:',
            '',
        ];

        itens.forEach((item, index) => {
            linhas.push(`*Item ${index + 1}:* ${item.nome}`);
            if (item.tamanho) linhas.push(`- Tamanho: ${item.tamanho}`);
            if (item.cor) linhas.push(`- Cor: ${item.cor}`);
            if (item.modelo) linhas.push(`- Modelo: ${item.modelo}`);
            if (item.material) linhas.push(`- Material: ${item.material}`);
            linhas.push(`- Quantidade: ${item.quantidade} un`);
            linhas.push(`- Preço (somado): ${moeda(subtotal(item))}`);
            linhas.push('');
        });

        linhas.push(`*VALOR TOTAL APROXIMADO: ${moeda(total)}*`, '');
        linhas.push(`Nome: ${nome || '[seu nome]'}`);
        if (observacao) linhas.push(`Observação: ${observacao}`);
        linhas.push('', 'Fico no aguardo do contato para definir a arte da estampa!');

        return linhas.join('\n');
    }

    const mensagem = montarMensagem();
    
        function enviar(evento) {
            evento.preventDefault(); // não recarrega a página
            if (itens.length === 0) return;
    
            // AQUI: registre o pedido no back-end (é o que vai aparecer na tela Pedidos do Admin)
    
            const url = `https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(mensagem)}`;
            window.open(url, '_blank', 'noopener,noreferrer');
    
            setLinkEnviado(url);   // guarda o link, caso o cliente precise abrir o WhatsApp de novo
            limparCarrinho?.();    // esvazia o carrinho: o pedido já foi montado
        }
    
        // Depois do envio: o carrinho já está vazio, então mostramos esta tela no lugar do resumo
        if (linkEnviado) {
            return (
                <main className="resumo-pedido">
                    <div className="resumo-pedido__conteudo">
                        <h1 className="resumo-pedido__titulo">Resumo enviado para o WhatsApp</h1>
                        <div className="resumo-pedido__bloco resumo-pedido__vazio">
                            <p>Falta só tocar em enviar na conversa. A loja entra em contato para combinar a arte e os detalhes do pedido.</p>
                            <a href={linkEnviado} target="_blank" rel="noopener noreferrer" className="resumo-pedido__enviar">
                                ABRIR O WHATSAPP DE NOVO
                            </a>
                            <Link to="/produtos" className="resumo-pedido__botao-claro">Voltar para a loja</Link>
                        </div>
                    </div>
                </main>
            );
        }

    // Carrinho vazio: não tem o que enviar
    if (itens.length === 0) {
        return (
            <main className="resumo-pedido">
                <div className="resumo-pedido__conteudo">
                    <h1 className="resumo-pedido__titulo">Resumo do pedido</h1>
                    <div className="resumo-pedido__bloco resumo-pedido__vazio">
                        <p>Seu carrinho está vazio.</p>
                        <Link to="/produtos" className="resumo-pedido__botao-claro">Explore a loja</Link>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="resumo-pedido">
            <div className="resumo-pedido__conteudo">
                <div>
                    <Link to="/produtos" className="resumo-pedido__voltar">← Continuar adicionando</Link>
                    <h1 className="resumo-pedido__titulo">Resumo do pedido</h1>
                    <p className="resumo-pedido__intro">
                        Confira os itens e envie para a loja. Você não paga nada aqui: a compra é finalizada na conversa pelo WhatsApp.
                    </p>
                </div>

                <div className="resumo-pedido__colunas">
                    {/* ===== Itens do carrinho ===== */}
                    <section className="resumo-pedido__bloco resumo-pedido__itens" aria-labelledby="rp-itens">
                        <h2 id="rp-itens">Seus itens</h2>

                        {itens.map((item, index) => (
                            <div className="resumo-pedido__item" key={index}>
                                <img src={item.imagem} alt={item.nome} className="resumo-pedido__foto" />

                                <div className="resumo-pedido__info">
                                    <strong>{item.nome}</strong>
                                    <div className="resumo-pedido__etiquetas">
                                        {/* Só mostra as características que o produto tem */}
                                        {[item.tamanho, item.cor, item.modelo, item.material]
                                            .filter(Boolean)
                                            .map((valor) => <span className="resumo-pedido__etiqueta" key={valor}>{valor}</span>)}
                                    </div>
                                    <span>{moeda(parseFloat(item.preco))}</span>
                                </div>

                                <div className="resumo-pedido__controles">
                                    {alterarQuantidade ? (
                                        <div className="resumo-pedido__quantidade">
                                            <button type="button" aria-label={`Diminuir quantidade de ${item.nome}`}
                                                onClick={() => alterarQuantidade(index, item.quantidade - 1)}>−</button>
                                            <span>{String(item.quantidade).padStart(2, '0')}</span>
                                            <button type="button" aria-label={`Aumentar quantidade de ${item.nome}`}
                                                onClick={() => alterarQuantidade(index, item.quantidade + 1)}>+</button>
                                        </div>
                                    ) : (
                                        <span>Qtd: {String(item.quantidade).padStart(2, '0')}</span>
                                    )}
                                    <button type="button" className="resumo-pedido__remover"
                                        onClick={() => removerDoCarrinho(index)}>
                                        Remover
                                    </button>
                                </div>
                            </div>
                        ))}

                        <div className="resumo-pedido__total">
                            <span>Total estimado</span>
                            <strong>{moeda(total)}</strong>
                        </div>
                        <p className="resumo-pedido__nota">Os valores finais são confirmados pela loja na conversa.</p>
                    </section>

                    {/* ===== Dados e envio ===== */}
                    <section className="resumo-pedido__bloco resumo-pedido__envio" aria-labelledby="rp-envio">
                        <h2 id="rp-envio">Para quem vamos enviar?</h2>

                        <form onSubmit={enviar} className="resumo-pedido__form">
                            <div className="resumo-pedido__campo">
                                <label htmlFor="rp-nome">Seu nome *</label>
                                <input id="rp-nome" type="text" required placeholder="Como devemos te chamar?"
                                    value={nome} onChange={(e) => setNome(e.target.value)} />
                            </div>

                            <div className="resumo-pedido__campo">
                                <label htmlFor="rp-obs">Observação (opcional)</label>
                                <textarea id="rp-obs" rows={3} placeholder="Ex.: preciso da camisa com a minha logo"
                                    value={observacao} onChange={(e) => setObservacao(e.target.value)} />
                            </div>

                            {/* Prévia: muda enquanto o cliente digita */}
                            <div>
                                <div className="resumo-pedido__rotulo">Mensagem que será enviada</div>
                                <div className="resumo-pedido__previa">{comNegrito(mensagem)}</div>
                            </div>

                            <button type="submit" className="resumo-pedido__enviar">
                                ENVIAR RESUMO PELO WHATSAPP
                            </button>
                            <p className="resumo-pedido__nota resumo-pedido__nota--centro">
                                Você será levado ao WhatsApp com a mensagem pronta para enviar.
                            </p>
                        </form>
                    </section>
                </div>
            </div>
        </main>
    );
}
