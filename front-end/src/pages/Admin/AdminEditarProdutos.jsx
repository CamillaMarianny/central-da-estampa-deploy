
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Layout from "../../components/admin/AdminLayout";
import ProdutoForm from "../../components/admin/AdminProdutoForm";
import ConfirmarExclusao from "../../components/admin/AdminConfirmarExclusao";
import { ROTA_BASE } from "../../data/adminDados";
import { api } from "../../services/api";

export default function EditarProduto() {
    const { id } = useParams();
    const navegar = useNavigate();

    const [produto, setProduto] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [confirmando, setConfirmando] = useState(false);
    const [erro, setErro] = useState("");

    // Busca o produto no Django pelo id
    useEffect(() => {
        api.buscarProduto(id)
            .then(setProduto)
            .catch(() => setProduto(null))
            .finally(() => setCarregando(false));
    }, [id]);

    if (carregando) {
        return (
            <Layout>
                <p>Carregando...</p>
            </Layout>
        );
    }

    // Se o id não existir, avisa em vez de quebrar a tela
    if (!produto) {
        return (
            <Layout>
                <p>Produto não encontrado.</p>
                <Link className="voltar" to={`${ROTA_BASE}/produtos`}>
                    Voltar para produtos
                </Link>
            </Layout>
        );
    }

    async function salvar({
        fotos = [],
        foto,
        imagemPrincipalId,
        fotoPrincipalNova = 0,
        ...dados
    }) {
        setSalvando(true);
        setErro("");

        try {
            // 1. Atualiza os dados do produto
            await api.atualizarProduto(produto.id, dados);

            // 2. Compatibilidade com o formulário antigo e o novo
            const arquivos = fotos.length
                ? fotos
                : foto
                    ? [foto]
                    : [];

            const imagensAntigas = produto.imagens || [];

            // 3. Atualiza a imagem principal entre as imagens existentes
            if (imagemPrincipalId) {
                await Promise.all(
                    imagensAntigas.map((imagem) =>
                        api.atualizarImagem(imagem.id, {
                            imagem_principal:
                                String(imagem.id) === String(imagemPrincipalId)
                        })
                    )
                );
            } else if (arquivos.length > 0) {
                // Se uma nova imagem foi escolhida como principal,
                // desmarca todas as imagens antigas
                await Promise.all(
                    imagensAntigas.map((imagem) =>
                        api.atualizarImagem(imagem.id, {
                            imagem_principal: false
                        })
                    )
                );
            }

            // 4. Envia as novas imagens, respeitando a escolha do formulário
            for (let i = 0; i < arquivos.length; i++) {
                const novaImagemPrincipal =
                    !imagemPrincipalId &&
                    i === Number(fotoPrincipalNova);

                await api.enviarImagemProduto(
                    produto.id,
                    arquivos[i],
                    dados.nome,
                    novaImagemPrincipal
                );
            }

            navegar(`${ROTA_BASE}/produtos`);
        } catch (e) {
            setErro(e.message || "Não foi possível atualizar o produto.");
        } finally {
            setSalvando(false);
        }
    }

    // Clicou em "Excluir produto" no popup
    async function confirmarExclusao() {
        setConfirmando(false);

        try {
            await api.excluirProduto(produto.id);
            navegar(`${ROTA_BASE}/produtos`);
        } catch {
            setErro(
                "Não foi possível excluir o produto. Se ele já está em algum pedido, o Django bloqueia a exclusão."
            );
        }
    }

    return (
        <Layout>
            {erro && <p role="alert">{erro}</p>}

            {/* key faz o formulário recomeçar com os valores certos ao trocar de produto */}
            <ProdutoForm
                key={produto.id}
                modo="editar"
                produto={produto}
                aoSalvar={salvar}
                aoExcluir={() => setConfirmando(true)}
                salvando={salvando}
            />

            <ConfirmarExclusao
                aberto={confirmando}
                nome={produto.nome}
                aoConfirmar={confirmarExclusao}
                aoCancelar={() => setConfirmando(false)}
            />
        </Layout>
    );
}
