
import { createContext, useState, useContext } from "react";

const CartContext = createContext();

function recalcularPrecos(itens) {
    return itens.map((item) => {
        const quantidadeProduto = itens
            .filter((outro) => outro.produtoId === item.produtoId)
            .reduce((total, outro) => total + Number(outro.quantidade || 0), 0);

        const temAtacado =
            Number(item.precoAtacado) > 0 &&
            Number(item.quantidadeAtacado) > 0;

        const atacadoAplicado =
            temAtacado &&
            quantidadeProduto >= Number(item.quantidadeAtacado);

        const precoBase = atacadoAplicado
            ? Number(item.precoAtacado)
            : Number(item.precoVarejo ?? item.preco ?? 0);

        return {
            ...item,
            preco: precoBase + Number(item.adicionalTamanho || 0),
            atacadoAplicado,
        };
    });
}

export function CartProvider({ children }) {
    const [itens, setItens] = useState([]);
    const [carrinhoAberto, setCarrinhoAberto] = useState(false);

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

            return recalcularPrecos(atualizados);
        });

        setCarrinhoAberto(true);
    };

    const removerDoCarrinho = (indexParaRemover) => {
        setItens((anteriores) =>
            recalcularPrecos(
                anteriores.filter((_, index) => index !== indexParaRemover)
            )
        );
    };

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

            return recalcularPrecos(atualizados);
        });
    };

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
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
    return useContext(CartContext);
}
