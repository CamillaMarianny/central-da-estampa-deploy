import { useEffect, useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import AdminIcone from "./AdminIcone";
import { ROTA_BASE } from "../../data/adminDados";
import { api } from "../../services/api";
import "../../css/components/admin.css";

// Itens do menu lateral
const itensMenu = [
    { para: `${ROTA_BASE}/dashboard`, icone: "estatisticas", texto: "Estatísticas" },
    { para: `${ROTA_BASE}/produtos`, icone: "produtos", texto: "Produtos" },
    { para: `${ROTA_BASE}/categorias`, icone: "produtos", texto: "Categorias" },
    { para: `${ROTA_BASE}/pedidos`, icone: "pedidos", texto: "Pedidos" },
    { para: `${ROTA_BASE}/configuracoes`, icone: "config", texto: "Configurações" },
];

// Transforma "yngrid.paiva@email.com" ou "admin" em um nome legível
function formatarNome(texto) {
    if (!texto) return "Administrador";
    const base = texto.includes("@") ? texto.split("@")[0] : texto;
    return base
        .replace(/[._-]+/g, " ")
        .trim()
        .replace(/\b\w/g, (letra) => letra.toUpperCase());
}

// Gera 2 iniciais para o avatar (ex.: "Yngrid Paiva" -> "YP", "Admin" -> "AD")
function obterIniciais(nome) {
    const partes = String(nome || "AD").trim().split(/\s+/).filter(Boolean);
    if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
    return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
}

function lerUsuarioSalvo() {
    try {
        const bruto =
            sessionStorage.getItem("usuario_admin") ||
            localStorage.getItem("usuario_admin");
        return bruto ? JSON.parse(bruto) : null;
    } catch {
        return null;
    }
}

export default function AdminLayout({ children, classeConteudo = "conteudo" }) {
    const navigate = useNavigate();
    const [usuario, setUsuario] = useState(lerUsuarioSalvo);

    // Se o usuário já estava logado antes dessa atualização, tenta buscar da API
    useEffect(() => {
        if (usuario) return;
        let ativo = true;

        api.verificarAdmin()
            .then((dados) => {
                if (!ativo || !dados) return;
                const origem = dados.user || dados;
                const nomeCompleto = [origem.first_name, origem.last_name]
                    .filter(Boolean)
                    .join(" ")
                    .trim();
                const nome = origem.nome || nomeCompleto || origem.username;

                if (nome) {
                    const novoUsuario = {
                        nome,
                        cargo:
                            origem.cargo ||
                            (origem.is_superuser ? "Superadmin" : "Administrador"),
                    };
                    setUsuario(novoUsuario);
                }
            })
            .catch(() => { });

        return () => {
            ativo = false;
        };
    }, [usuario]);

    const nomeExibido = formatarNome(usuario?.nome);
    const cargoExibido = usuario?.cargo || "Administrador";
    const iniciais = obterIniciais(nomeExibido);
    const ehSuperadmin = cargoExibido.toLowerCase() === "superadmin";

    function sairDaConta() {
        sessionStorage.removeItem("token_admin");
        localStorage.removeItem("token_admin");
        sessionStorage.removeItem("usuario_admin");
        localStorage.removeItem("usuario_admin");
        navigate("/admin/login", { replace: true });
    }

    return (
        <div className="admin">
            <div className="layout">
                {/* ===== Barra lateral ===== */}
                <aside className="lateral">
                    <Link className="logo" to={`${ROTA_BASE}/dashboard`}>
                        <img
                            src="/img/logo_central_da_estampa.jpg"
                            alt="Central da Estampa"
                            style={{ display: "block", width: "100%", maxWidth: 180, height: "auto" }}
                        />
                    </Link>

                    <nav className="menu" aria-label="Menu do Admin">
                        {itensMenu.map((item) => (
                            <NavLink key={item.para} to={item.para}>
                                <AdminIcone nome={item.icone} /> {item.texto}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="usuario">
                        <div
                            className={`usuario__foto ${ehSuperadmin ? "usuario__foto--superadmin" : ""}`}
                            aria-hidden="true"
                        >
                            {iniciais}
                        </div>
                        <div className="usuario__nome" title={nomeExibido}>
                            {nomeExibido}
                            <span className="usuario__cargo">{cargoExibido}</span>
                        </div>
                        <button
                            type="button"
                            aria-label="Sair da conta"
                            title="Sair da conta"
                            onClick={sairDaConta}
                        >
                            <AdminIcone nome="sair" />
                        </button>
                    </div>
                </aside>

                {/* ===== Conteúdo da página ===== */}
                <main className={classeConteudo}>{children}</main>
            </div>
        </div>
    );
}