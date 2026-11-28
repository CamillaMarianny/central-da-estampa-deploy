import { Link, useNavigate, useParams } from "react-router-dom";
import Layout from "../../components/admin/AdminLayout";
import ProdutoForm from "../../components/admin/AdminProdutoForm";
import { produtosExemplo } from "../../data/adminDados";

export default function EditarProduto() {
    const { id } = useParams();       // vem da rota /produtos/:id/editar
    const navegar = useNavigate();

    // Por enquanto procura nos dados de exemplo; depois, busque na API pelo id
    const produto = produtosExemplo.find((p) => p.id === Number(id));

    // Se o id não existir, avisa em vez de quebrar a tela
    if (!produto) {
        return (
            <Layout>
                <p>Produto não encontrado.</p>
                <Link className="voltar" to="/produtos">Voltar para produtos</Link>
            </Layout>
        );
    }

    function salvar(dados) {
        // AQUI: envie as alterações para o seu back-end
        console.log("Produto editado:", produto.id, dados);
        navegar("/produtos");
    }

    function excluir() {
        // AQUI: peça confirmação (como no popup da lista) e exclua no back-end
        navegar("/produtos");
    }

    return (
        <Layout>
            {/* key faz o formulário recomeçar com os valores certos ao trocar de produto */}
            <ProdutoForm key={produto.id} modo="editar" produto={produto} aoSalvar={salvar} aoExcluir={excluir} />
        </Layout>
    );
}