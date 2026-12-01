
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

    async function salvar({
        fotos = [],
        foto,
        fotoPrincipalNova = 0,
        imagemPrincipalId,
        ...dados
    }) {
        setSalvando(true);
        setErro("");

        try {
            // 1. Cria o produto
            const novo = await api.criarProduto(dados);

            // 2. Compatibilidade com o formulário antigo e o novo
            const arquivos = fotos.length
                ? fotos
                : foto
                    ? [foto]
                    : [];

            // 3. Envia todas as imagens, respeitando a principal escolhida
            for (let i = 0; i < arquivos.length; i++) {
                await api.enviarImagemProduto(
                    novo.id,
                    arquivos[i],
                    dados.nome,
                    i === Number(fotoPrincipalNova)
                );
            }

            navegar(`${ROTA_BASE}/produtos`);
        } catch (e) {
            setErro(e.message || "Não foi possível salvar o produto.");
        } finally {
            setSalvando(false);
        }
    }

    return (
        <Layout>
            {erro && <p role="alert">{erro}</p>}
            <ProdutoForm
                modo="adicionar"
                aoSalvar={salvar}
                salvando={salvando}
            />
        </Layout>
    );
}
