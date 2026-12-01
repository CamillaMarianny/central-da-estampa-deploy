
import { createContext, useEffect, useMemo, useState, useContext } from "react";
import { api } from "../services/api";

const CartContext = createContext();

export function CartProvider({ children }) {
    const [itens, setItens] = useState([]);
    const [carrinhoAberto, setCarrinhoAberto] = useState(false);
    const [estadoResumo, setEstadoResumo] = useState(null);

    // Prepara somente identificadores e quantidades para a prévia autoritativa da API.
    const itensParaResumo = useMemo(
        () =>
            itens.map((item) => ({
                produto: item.produtoId,
                quantidade: Number(item.quantidade),
                tamanho: item.tamanho || "",
                cor: item.cor || "",
            })),
        [itens]
    );
    const chaveResumo = JSON.stringify(itensParaResumo);

    // Busca novamente o resumo sempre que a composição do carrinho muda.
    useEffect(() => {
        if (itensParaResumo.length === 0) return undefined;

        let requisicaoAtiva = true;
        const temporizador = setTimeout(() => {
            setEstadoResumo({
                chave: chaveResumo,
                carregando: true,
                erro: "",
                dados: null,
            });

            api.calcularResumoPedido({ itens: itensParaResumo })
                .then((dados) => {
                    if (requisicaoAtiva) {
                        setEstadoResumo({
                            chave: chaveResumo,
                            carregando: false,
                            erro: "",
                            dados,
                        });
                    }
                })
                .catch((erro) => {
                    if (requisicaoAtiva) {
                        setEstadoResumo({
                            chave: chaveResumo,
                            carregando: false,
                            erro: erro.message,
                            dados: null,
                        });
                    }
                });
        }, 250);

        return () => {
            requisicaoAtiva = false;
            clearTimeout(temporizador);
        };
    }, [itensParaResumo, chaveResumo]);

    const resumoValido = estadoResumo?.chave === chaveResumo;
    const resumoPedido = resumoValido ? estadoResumo.dados : null;
    const resumoCarregando = itens.length > 0 && (
        !resumoValido || estadoResumo.carregando
    );
    const erroResumo = resumoValido ? estadoResumo.erro : "";

    // Adiciona uma variação ao carrinho ou soma a quantidade da variação existente.
    const adicionarAoCarrinho = (produtoSelecionado) => {
        setItens((anteriores) => {
            const existente = anteriores.find(
                (item) =>
                    item.produtoId === produtoSelecionado.produtoId &&
                    item.tamanho === produtoSelecionado.tamanho &&
                    item.cor === produtoSelecionado.cor &&
                    item.modelo === produtoSelecionado.modelo &&
                    item.material === produtoSelecionado.material
            );

            const atualizados = existente
                ? anteriores.map((item) =>
                    item === existente
                        ? {
                            ...item,
                            quantidade:
                                Number(item.quantidade) +
                                Number(produtoSelecionado.quantidade),
                        }
                        : item
                )
                : [...anteriores, produtoSelecionado];

            return atualizados;
        });

        setCarrinhoAberto(true);
    };

    // Remove do carrinho o item selecionado.
    const removerDoCarrinho = (indexParaRemover) => {
        setItens((anteriores) =>
            anteriores.filter((_, index) => index !== indexParaRemover)
        );
    };

    // Atualiza a quantidade sem calcular preços no navegador.
    const alterarQuantidade = (index, novaQuantidade) => {
        setItens((anteriores) => {
            const itemAtual = anteriores[index];

            if (!itemAtual) return anteriores;

            const quantidadeDesejada = Math.max(1, Number(novaQuantidade));

            const quantidadeOutrasVariacoes = anteriores
                .filter(
                    (item, i) =>
                        i !== index &&
                        item.produtoId === itemAtual.produtoId
                )
                .reduce(
                    (total, item) => total + Number(item.quantidade || 0),
                    0
                );

            const minimo = Number(itemAtual.quantidadeMinima || 1);

            const quantidadePermitida = Math.max(
                1,
                minimo - quantidadeOutrasVariacoes
            );

            const quantidadeFinal = Math.max(
                quantidadeDesejada,
                quantidadePermitida
            );

            const atualizados = anteriores.map((item, i) =>
                i === index
                    ? { ...item, quantidade: quantidadeFinal }
                    : item
            );

            return atualizados;
        });
    };

    // Esvazia o carrinho após a confirmação do pedido.
    const limparCarrinho = () => {
        setItens([]);
    };

    return (
        <CartContext.Provider
            value={{
                itens,
                adicionarAoCarrinho,
                removerDoCarrinho,
                alterarQuantidade,
                limparCarrinho,
                carrinhoAberto,
                setCarrinhoAberto,
                resumoPedido,
                resumoCarregando,
                erroResumo,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
// Expõe o contexto do carrinho aos componentes que o consomem.
export function useCart() {
    return useContext(CartContext);
}
