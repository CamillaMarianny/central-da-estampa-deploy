import { NavLink, Link, useNavigate } from "react-router-dom";
import AdminIcone from "./AdminIcone";               // precisa estar na MESMA pasta que este arquivo
import { ROTA_BASE } from "../../data/adminDados";
import "../../css/components/admin.css";

// Itens do menu lateral
const itensMenu = [
    { para: `${ROTA_BASE}/dashboard`, icone: "estatisticas", texto: "Estatísticas" },
    { para: `${ROTA_BASE}/produtos`, icone: "produtos", texto: "Produtos" },
    { para: `${ROTA_BASE}/categorias`, icone: "produtos", texto: "Categorias" },
    { para: `${ROTA_BASE}/pedidos`, icone: "pedidos", texto: "Pedidos" },
    { para: `${ROTA_BASE}/configuracoes`, icone: "config", texto: "Configurações" },
];

// Barra lateral + área de conteúdo das páginas do Admin.
// A classe "admin" na primeira <div> é o que prende o CSS só aqui dentro.
export default function AdminLayout({ children, classeConteudo = "conteudo" }) {
    const navigate = useNavigate();

    function sairDaConta() {
        sessionStorage.removeItem("token_admin");
        localStorage.removeItem("token_admin");
        navigate("/admin/login", { replace: true });
    }

    return (
        <div className="admin">
            <div className="layout">
                {/* ===== Barra lateral ===== */}
                <aside className="lateral">
                    <Link className="logo" to={`${ROTA_BASE}/dashboard`}>
                        {/* Logo como imagem. O "/" no começo busca a imagem na pasta public
                (public/img/logo_central_da_estampa.jpg), de qualquer página do Admin.
                Para usar uma imagem da pasta src/assets, troque pelo import:
                  import logo from "../../assets/NOME_DA_IMAGEM.png";
                e use  src={logo}  */}
                        <img
                            src="/img/logo_central_da_estampa.jpg"
                            alt="Central da Estampa"
                            style={{ display: "block", width: "100%", maxWidth: 180, height: "auto" }}
                        />
                    </Link>

                    <nav className="menu" aria-label="Menu do Admin">
                        {/* O NavLink põe aria-current="page" sozinho na página atual (o CSS já usa isso) */}
                        {itensMenu.map((item) => (
                            <NavLink key={item.para} to={item.para}>
                                <AdminIcone nome={item.icone} /> {item.texto}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="usuario">
                        <div className="usuario__foto" aria-hidden="true" />
                        <div className="usuario__nome">
                            Usuário <span className="usuario__cargo">Cargo</span>
                        </div>
                        <button type="button" aria-label="Sair da conta" onClick={sairDaConta}>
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