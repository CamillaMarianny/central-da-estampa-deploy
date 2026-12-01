import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Layout from "../../components/admin/AdminLayout";
import ProdutoForm from "../../components/admin/AdminProdutoForm";
import ConfirmarExclusao from "../../components/admin/AdminConfirmarExclusao";
import { ROTA_BASE } from "../../data/adminDados";
import { api } from "../../services/api";

export default function EditarProduto() {
    const { id } = useParams();       // vem da rota produtos/:id/editar
    const navegar = useNavigate();

    const [produto, setProduto] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [confirmando, setConfirmando] = useState(false); // popup de excluir aberto?
    const [erro, setErro] = useState("");

    // Busca o produto no Django pelo id
    useEffect(() => {
        api.buscarProduto(id)
            .then(setProduto)
            .catch(() => setProduto(null))
            .finally(() => setCarregando(false));
    }, [id]);

    if (carregando) return <Layout><p>Carregando...</p></Layout>;

    // Se o id não existir, avisa em vez de quebrar a tela
    if (!produto) {
        return (
            <Layout>
                <p>Produto não encontrado.</p>
                <Link className="voltar" to={`${ROTA_BASE}/produtos`}>Voltar para produtos</Link>
            </Layout>
        );
    }

    async function salvar({ foto, ...dados }) {
        setSalvando(true);
        setErro("");

        try {
            // 1) Atualiza os dados (só os campos do formulário)
            await api.atualizarProduto(produto.id, dados);

            // 2) Se escolheu uma foto nova, envia e deixa a antiga de lado
            if (foto) {
                await api.enviarImagemProduto(produto.id, foto, dados.nome);

                const antigas = (produto.imagens || []).filter((i) => i.imagem_principal);
                await Promise.all(
                    antigas.map((i) => api.atualizarImagem(i.id, { imagem_principal: false }))
                );
            }

            navegar(`${ROTA_BASE}/produtos`);
        } catch (e) {
            setErro(e.message);
        } finally {
            setSalvando(false);
        }
    }

    // Clicou em "Excluir produto" no popup
    async function confirmarExclusao() {
        setConfirmando(false); // fecha o popup

        try {
            await api.excluirProduto(produto.id);
            navegar(`${ROTA_BASE}/produtos`);
        } catch {
            setErro("Não foi possível excluir o produto. Se ele já está em algum pedido, o Django bloqueia a exclusão.");
        }
    }

    return (
        <Layout>
            {erro && <p role="alert">{erro}</p>}
            {/* key faz o formulário recomeçar com os valores certos ao trocar de produto */}
            <ProdutoForm
                key={produto.id} modo="editar" produto={produto}
                aoSalvar={salvar} aoExcluir={() => setConfirmando(true)} salvando={salvando}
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