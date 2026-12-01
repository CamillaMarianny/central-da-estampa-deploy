import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/admin/AdminLayout";
import ProdutoForm from "../../components/admin/AdminProdutoForm";
import { ROTA_BASE } from "../../data/adminDados";
import { api } from "../../services/api";

export default function AdicionarProduto() {
    const navegar = useNavigate();
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState("");

    async function salvar({ foto, ...dados }) {
        setSalvando(true);
        setErro("");

        // 1) Cria o produto
        let novo;
        try {
            novo = await api.criarProduto(dados);
        } catch (e) {
            setErro(e.message);
            setSalvando(false);
            return;
        }

        // 2) Se escolheu foto, envia em seguida (o Django recebe a foto separada)
        if (foto) {
            try {
                await api.enviarImagemProduto(novo.id, foto, dados.nome);
            } catch {
                alert("O produto foi criado, mas a foto não foi enviada. Tente de novo na tela de edição.");
                navegar(`${ROTA_BASE}/produtos/${novo.id}/editar`);
                return;
            }
        }

        navegar(`${ROTA_BASE}/produtos`); // volta para a lista
    }

    return (
        <Layout>
            {erro && <p role="alert">{erro}</p>}
            <ProdutoForm modo="adicionar" aoSalvar={salvar} salvando={salvando} />
        </Layout>
    );
}