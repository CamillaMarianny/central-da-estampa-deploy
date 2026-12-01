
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
        ...dados
    }) {
        setSalvando(true);
        setErro("");

        // Remove imagemPrincipalId antes de enviar ao Django, pois produto novo
        // ainda não possui imagens salvas (evita também o aviso de variável não usada no VS Code)
        delete dados.imagemPrincipalId;

        // 1) Cria o produto primeiro
        let novo;
        try {
            novo = await api.criarProduto(dados);
        } catch (e) {
            setErro(e.message || "Não foi possível salvar o produto.");
            setSalvando(false);
            return;
        }

        // 2) Compatibilidade com o formulário antigo (1 foto) e o novo (múltiplas fotos)
        const arquivos = fotos.length
            ? fotos
            : foto
                ? [foto]
                : [];

        // 3) Se escolheu fotos, envia em seguida (o Django recebe as imagens separadas do produto)
        if (arquivos.length > 0) {
            try {
                // Envia todas as imagens, marcando apenas a escolhida como principal
                for (let i = 0; i < arquivos.length; i++) {
                    await api.enviarImagemProduto(
                        novo.id,
                        arquivos[i],
                        dados.nome,
                        i === Number(fotoPrincipalNova)
                    );
                }
            } catch {
                // Produto já existe no banco: redireciona para a edição para evitar duplicidade
                alert("O produto foi criado, mas houve um erro ao enviar as fotos. Tente de novo na tela de edição.");
                setSalvando(false);
                navegar(`${ROTA_BASE}/produtos/${novo.id}/editar`);
                return;
            }
        }

        setSalvando(false);
        navegar(`${ROTA_BASE}/produtos`); // volta para a lista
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