
import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { api } from "../../services/api";

// Componente responsável por verificar se o usuário
// possui autorização para acessar as páginas administrativas.
export default function RotaProtegida({ children }) {
    // null = ainda verificando
    // true = usuário autorizado
    // false = usuário não autorizado
    const [autorizado, setAutorizado] = useState(null);

    // Guarda a rota que o usuário tentou acessar.
    const location = useLocation();

    useEffect(() => {
        let componenteAtivo = true;

        async function verificarAcesso() {
            try {
                // Consulta o Django para validar o token
                // e verificar se o usuário é administrador.
                await api.verificarAdmin();

                if (componenteAtivo) {
                    setAutorizado(true);
                }
            } catch {
                // Se a API rejeitar a autenticação,
                // o acesso ao painel será bloqueado.
                if (componenteAtivo) {
                    setAutorizado(false);
                }
            }
        }

        verificarAcesso();

        // Evita atualizar o estado caso o componente
        // seja desmontado antes da resposta da API.
        return () => {
            componenteAtivo = false;
        };
    }, []);

    // Enquanto o Django verifica o token,
    // não exibe o conteúdo administrativo.
    if (autorizado === null) {
        return <p>Verificando acesso...</p>;
    }

    // Se não houver autorização, encaminha para o login.
    if (autorizado === false) {
        return (
            <Navigate
                to="/admin/login"
                replace
                state={{ de: location }}
            />
        );
    }

    // Se estiver autorizado, exibe o painel.
    return children;
}
