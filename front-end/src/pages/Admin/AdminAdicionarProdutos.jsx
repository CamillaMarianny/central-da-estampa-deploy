import { useNavigate } from "react-router-dom";
import Layout from "../../components/admin/AdminLayout";
import ProdutoForm from "../../components/admin/AdminProdutoForm";

export default function AdicionarProduto() {
    const navegar = useNavigate();

    function salvar(dados) {
        // AQUI: envie "dados" (nome, categoria, descricao, tamanhos, cores, foto) para o seu back-end
        console.log("Novo produto:", dados);
        navegar("/produtos"); // volta para a lista
    }

    return (
        <Layout>
            <ProdutoForm modo="adicionar" aoSalvar={salvar} />
        </Layout>
    );
}