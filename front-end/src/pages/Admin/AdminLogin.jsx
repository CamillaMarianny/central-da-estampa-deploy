import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../css/pages/admin/adminLogin.css';

import { api, salvarToken, removerToken } from '../../services/api';

export default function LoginAdmin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [erro, setErro] = useState('');
    const [lembrar, setLembrar] = useState(false);
    const [carregando, setCarregando] = useState(false);

    const navigate = useNavigate();

    const fazerLogin = async (evento) => {
        evento.preventDefault();

        setErro('');
        setCarregando(true);

        try {
            // Envia usuário/email e senha para o Django.
            const resposta = await api.login(email.trim(), password);

            // Guarda o token recebido do backend.
            salvarToken(resposta.token, lembrar);

            // Confirma que a conta possui acesso administrativo.
            const dadosAdmin = await api.verificarAdmin();

            // Usa os dados vindos da API; se não vierem, usa o usuário/e-mail digitado.
            const origem = dadosAdmin || resposta?.usuario || {};
            const nomeCompleto = [origem.first_name, origem.last_name]
                .filter(Boolean)
                .join(' ')
                .trim();

            const nomeUsuario =
                origem.nome || nomeCompleto || origem.username || email.trim();
            const cargoUsuario =
                origem.cargo ||
                (origem.is_superuser ? 'Superadmin' : 'Administrador');

            const storage = lembrar ? localStorage : sessionStorage;
            storage.setItem(
                'usuario_admin',
                JSON.stringify({ nome: nomeUsuario, cargo: cargoUsuario })
            );

            // Acessa o painel somente depois da autenticação.
            navigate('/admin/dashboard');

        } catch (erro) {
            removerToken();
            sessionStorage.removeItem('usuario_admin');
            localStorage.removeItem('usuario_admin');

            setErro(
                erro.message ||
                'Não foi possível realizar o login. Verifique suas credenciais.'
            );

            setPassword('');

        } finally {
            setCarregando(false);
        }
    };

    return (
        <div className="login-body">
            {/* Elementos puramente decorativos — círculos posicionados via CSS */}
            <div className="decor-circle decor-top-left"></div>
            <div className="decor-circle decor-bottom-right"></div>

            <div className="login-container">
                {/* Logo */}
                <div className="logo-wrapper">
                    <img
                        src="/img/logo_central_da_estampa.jpg"
                        alt="Logo Central da Estampa"
                        className="login-logo"
                    />
                </div>

                {/* Card de Login */}
                <div className="login-card">
                    <h1 className="login-title">Admin Login</h1>
                    <p className="login-subtitle">Entre com suas credenciais</p>

                    {erro && (
                        <div className="alerta-erro">
                            {erro}
                        </div>
                    )}

                    <form className="login-form" onSubmit={fazerLogin}>
                        <div className="input-group">
                            {/* placeholder=" " ativa o efeito de label flutuante do CSS */}
                            <input
                                type="text"
                                id="email"
                                name="username"
                                required
                                placeholder=" "
                                autoComplete="username"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />

                            <label htmlFor="email" className="label-form">
                                Usuário ou email
                            </label>

                            <span className="input-line"></span>
                        </div>

                        <div className="input-group">
                            <input
                                type="password"
                                id="password"
                                name="password"
                                required
                                placeholder=" "
                                autoComplete="current-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />

                            <label htmlFor="password" className="label-form">
                                Senha
                            </label>

                            <span className="input-line"></span>
                        </div>

                        <div className="form-actions">
                            <label className="remember-me">
                                <input
                                    type="checkbox"
                                    name="remember"
                                    id="remember"
                                    checked={lembrar}
                                    onChange={(e) => setLembrar(e.target.checked)}
                                />

                                <span className="checkbox-custom"></span>
                                <span className="remember-text">
                                    Lembrar-me
                                </span>
                            </label>

                            <a href="#" className="forgot-password">
                                Esqueceu a senha?
                            </a>
                        </div>

                        <button
                            type="submit"
                            className="btn-login"
                            disabled={carregando}
                        >
                            {carregando ? 'Entrando...' : 'Entrar'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}