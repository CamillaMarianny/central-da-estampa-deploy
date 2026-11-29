import { createContext, useState, useContext } from 'react';

// Criamos o contexto
const CartContext = createContext();

// Esse provedor vai abraçar o seu App.jsx
export function CartProvider({ children }) {
    const [itens, setItens] = useState([]);
    const [carrinhoAberto, setCarrinhoAberto] = useState(false);

    // Função para adicionar itens reais
    const adicionarAoCarrinho = (produtoSelecionado) => {
        setItens((prevItens) => {
            // Verifica se o produto com as mesmas características já está no carrinho
            const itemExistente = prevItens.find(
                (item) =>
                    item.produtoId === produtoSelecionado.produtoId &&
                    item.nome === produtoSelecionado.nome &&
                    item.tamanho === produtoSelecionado.tamanho &&
                    item.cor === produtoSelecionado.cor &&
                    item.modelo === produtoSelecionado.modelo &&
                    item.material === produtoSelecionado.material
            );

            if (itemExistente) {
                // Se já existe, só aumenta a quantidade
                return prevItens.map((item) =>
                    item === itemExistente
                        ? { ...item, quantidade: item.quantidade + produtoSelecionado.quantidade }
                        : item
                );
            }
            // Se não, adiciona um item novo
            return [...prevItens, produtoSelecionado];
        });

        // Abre o carrinho automaticamente para o usuário ver o que acabou de colocar
        setCarrinhoAberto(true);
    };

    const removerDoCarrinho = (indexParaRemover) => {
        setItens((prevItens) => prevItens.filter((_, index) => index !== indexParaRemover));
    };

    // Muda a quantidade de um item (nunca fica menor que 1). Usada pelos botões − e + do resumo.
    const alterarQuantidade = (index, novaQuantidade) => {
        setItens((prevItens) =>
            prevItens.map((item, i) =>
                i === index ? { ...item, quantidade: Math.max(1, novaQuantidade) } : item
            )
        );
    };

    // Esvazia o carrinho. Usada depois que o cliente envia o resumo para o WhatsApp.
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
                setCarrinhoAberto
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