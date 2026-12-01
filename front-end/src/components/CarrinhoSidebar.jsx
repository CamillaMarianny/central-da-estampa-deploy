import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../css/components/carrinho.css';

// Formata valores recebidos da API para exibição em reais.
const moeda = (valor) =>
    `R$ ${Number(valor || 0).toFixed(2).replace('.', ',')}`;

// Mostra os itens do carrinho e os valores calculados no backend.
export default function CarrinhoSidebar() {
    const {
        itens,
        carrinhoAberto,
        setCarrinhoAberto,
        removerDoCarrinho,
        alterarQuantidade,
        resumoPedido,
        resumoCarregando,
        erroResumo,
    } = useCart();

    // Fecha o painel lateral do carrinho.
    const onClose = () => setCarrinhoAberto(false);

    // Soma as quantidades de cada produto, mesmo quando existem tamanhos,
    // cores ou modelos diferentes no carrinho.
    const quantidadePorProduto = itens.reduce((grupos, item) => {
        const id = item.produtoId;
        grupos[id] = (grupos[id] || 0) + Number(item.quantidade || 0);
        return grupos;
    }, {});

    const produtosAbaixoDoMinimo = itens.filter((item, index) => {
        const primeiraOcorrencia = itens.findIndex(
            (outro) => outro.produtoId === item.produtoId
        ) === index;
        const minimo = Number(item.quantidadeMinima || 1);
        return primeiraOcorrencia &&
            Number(quantidadePorProduto[item.produtoId] || 0) < minimo;
    });

    // Abre o WhatsApp usando os valores calculados e retornados pela API.
    const finalizarPedido = () => {
        if (itens.length === 0) return;

        if (!resumoPedido || resumoCarregando) {
            alert(erroResumo || 'Aguarde o cálculo do resumo pela API.');
            return;
        }

        if (produtosAbaixoDoMinimo.length > 0) {
            const nomes = produtosAbaixoDoMinimo
                .map((item) => {
                    const minimo = Number(item.quantidadeMinima || 1);
                    const quantidade = Number(quantidadePorProduto[item.produtoId] || 0);
                    return `${item.nome}: mínimo de ${minimo} unidade(s), selecionadas ${quantidade}`;
                })
                .join('\n');

            alert(
                `Ajuste a quantidade mínima antes de finalizar o pedido:\n\n${nomes}`
            );
            return;
        }

        let resumo = 'Olá, Central da Estampa! Gostaria de finalizar o seguinte pedido montado pelo site:\n\n';

        itens.forEach((item, index) => {
            const itemCalculado = resumoPedido.itens[index];
            resumo += `*Item ${index + 1}:* ${item.nome}\n`;
            if (item.tamanho) resumo += `- Tamanho: ${item.tamanho}\n`;
            if (item.cor) resumo += `- Cor: ${item.cor}\n`;
            if (item.modelo) resumo += `- Modelo: ${item.modelo}\n`;
            if (item.material) resumo += `- Material: ${item.material}\n`;
            resumo += `- Quantidade: ${item.quantidade} un\n`;
            resumo += `- Preço unitário: ${moeda(itemCalculado.preco_unitario)}\n`;
            resumo += `- Subtotal: ${moeda(itemCalculado.subtotal)}\n`;
            if (Number(itemCalculado.desconto) > 0) {
                resumo += `- Desconto: ${moeda(itemCalculado.desconto)}\n`;
            }
            resumo += '\n';
        });

        resumo += `Subtotal: ${moeda(resumoPedido.subtotal)}\n`;
        resumo += `Desconto: ${moeda(resumoPedido.desconto)}\n`;
        resumo += `Frete: ${moeda(resumoPedido.frete)} (${resumoPedido.frete_observacao})\n`;
        resumo += `*TOTAL ESTIMADO: ${moeda(resumoPedido.total)}*\n\n`;
        resumo += 'Fico no aguardo do contato para definir a arte da estampa!';

        const urlWhats = `https://wa.me/5561993401162?text=${encodeURIComponent(resumo)}`;
        window.open(urlWhats, '_blank', 'noopener,noreferrer');
    };

    return (
        <>
            <div
                className={`carrinho-overlay ${carrinhoAberto ? 'aberto' : ''}`}
                onClick={onClose}
            />

            <aside
                className={`carrinho-drawer ${carrinhoAberto ? 'aberto' : ''}`}
                aria-label="Carrinho de compras"
                aria-hidden={!carrinhoAberto}
            >
                <div className="carrinho-header">
                    <div className="carrinho-titulo-wrapper">
                        <div className="carrinho-icone-fundo">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7 18C5.9 18 5.01 18.9 5.01 20C5.01 21.1 5.9 22 7 22C8.1 22 9 21.1 9 20C9 18.9 8.1 18 7 18ZM1 2V4H3L6.6 11.59L5.24 14.04C5.09 14.32 5 14.65 5 15C5 16.1 5.9 17 7 17H19V15H7.42C7.28 15 7.17 14.89 7.17 14.75L7.2 14.63L8.1 13H15.55C16.3 13 16.96 12.59 17.3 11.97L20.88 5.48C20.96 5.34 21 5.17 21 5C21 4.45 20.55 4 20 4H5.21L4.27 2H1ZM17 18C15.9 18 15.01 18.9 15.01 20C15.01 21.1 15.9 22 17 22C18.1 22 19 21.1 19 20C19 18.9 18.1 18 17 18Z" />
                            </svg>
                        </div>
                        <h2 className="carrinho-titulo">Carrinho de Compra</h2>
                    </div>

                    <button
                        type="button"
                        className="btn-fechar-carrinho"
                        onClick={onClose}
                        aria-label="Fechar carrinho"
                    >
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z" />
                        </svg>
                    </button>
                </div>

                {itens.length === 0 ? (
                    <div className="carrinho-vazio">
                        <svg width="156" height="156" viewBox="0 0 24 24" fill="#F35820" xmlns="http://www.w3.org/2000/svg">
                            <path d="M22.73 6.64L19.46 12.52C19.04 13.29 18.23 13.78 17.32 13.78H8.56L7.33 16H20V18H7.33C6.35 18 5.62 17.06 5.95 16.14L7.33 13.52L3.6 4H1V2H5.21L8.94 11.48H17.32L20.8 5.25L22.73 6.64Z" />
                            <circle cx="9" cy="20" r="2" fill="#F35820" />
                            <circle cx="18" cy="20" r="2" fill="#F35820" />
                            <path d="M17.16 2.84L15.04 4.96L17.16 7.08L15.75 8.5L12.92 5.67L15.75 2.84L17.16 4.25Z" fill="none" />
                            <path d="M1.5 1.5L22.5 22.5" stroke="#F35820" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        <h3 className="carrinho-vazio-texto">Seu carrinho está vazio!</h3>
                        <Link to="/produtos" className="btn-explore-loja" onClick={onClose}>
                            Explore a loja
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="carrinho-conteudo">
                            {itens.map((item, index) => {
                                const quantidade = Number(item.quantidade || 0);
                                const itemCalculado = resumoPedido?.itens?.[index];

                                return (
                                    <div className="carrinho-item" key={`${item.produtoId}-${item.tamanho}-${item.cor}-${item.modelo}-${item.material}-${index}`}>
                                        <img src={item.imagem} alt={item.nome} className="item-img" />

                                        <div className="item-detalhes">
                                            <div>
                                                <h4 className="item-titulo">{item.nome}</h4>
                                                <div className="item-tags">
                                                    {item.tamanho && <span className="tag-badge">{item.tamanho}</span>}
                                                    {item.cor && <span className="tag-badge">{item.cor}</span>}
                                                    {item.modelo && <span className="tag-badge">{item.modelo}</span>}
                                                </div>
                                                <p className="item-preco">
                                                    {itemCalculado
                                                        ? `${moeda(itemCalculado.preco_unitario)} por unidade`
                                                        : (resumoCarregando ? 'Calculando valores...' : 'Valores indisponíveis')}
                                                </p>
                                                {itemCalculado?.atacado_aplicado && (
                                                    <small>Preço de atacado aplicado</small>
                                                )}
                                                <p className="item-subtotal">
                                                    Subtotal: {itemCalculado
                                                        ? moeda(itemCalculado.subtotal)
                                                        : '—'}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="item-controles">
                                            <button
                                                type="button"
                                                className="btn-remover"
                                                title="Remover item"
                                                aria-label={`Remover ${item.nome}`}
                                                onClick={() => removerDoCarrinho(index)}
                                            >
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M6 19C6 20.1 6.9 21 8 21H16C17.1 21 18 20.1 18 19V7H6V19ZM19 4H15.5L14.5 3H9.5L8.5 4H5V6H19V4Z" />
                                                </svg>
                                            </button>

                                            <div className="quantidade-seletor">
                                                <button
                                                    type="button"
                                                    aria-label={`Diminuir quantidade de ${item.nome}`}
                                                    onClick={() => alterarQuantidade(index, quantidade - 1)}
                                                >
                                                    −
                                                </button>
                                                <span className="qtd-valor-carrinho">
                                                    {String(quantidade).padStart(2, '0')}
                                                </span>
                                                <button
                                                    type="button"
                                                    aria-label={`Aumentar quantidade de ${item.nome}`}
                                                    onClick={() => alterarQuantidade(index, quantidade + 1)}
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="carrinho-footer">
                            {erroResumo && <p role="alert">{erroResumo}</p>}
                            <div className="carrinho-total">
                                <strong>Total estimado:</strong>
                                <strong>
                                    {resumoPedido
                                        ? moeda(resumoPedido.total)
                                        : (resumoCarregando ? 'Calculando...' : 'Indisponível')}
                                </strong>
                            </div>

                            <button type="button" className="btn-carrinho-continuar" onClick={onClose}>
                                CONTINUAR ADICIONANDO
                            </button>
                            <button
                                type="button"
                                className="btn-carrinho-finalizar"
                                onClick={finalizarPedido}
                                disabled={resumoCarregando || !resumoPedido}
                            >
                                FINALIZAR PEDIDO
                            </button>
                        </div>
                    </>
                )}
            </aside>
        </>
    );
}
