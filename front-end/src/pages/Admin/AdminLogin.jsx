import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../css/pages/admin/adminLogin.css';

export default function LoginAdmin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [erro, setErro] = useState('');

    const navigate = useNavigate();

    const fazerLogin = (evento) => {
        evento.preventDefault();

        // Simula uma validação por Banco de Dados - Temporário
        if (email === 'admin@admin.com' && password === '123456') {
            setErro('');
            // Redireciona via React Router (sem recarregar a página)
            navigate('/adm-estatisticas');
        } else {
            setErro('Credenciais inválidas. Tente novamente.');
            setPassword('');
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
                                type="email"
                                id="email"
                                name="email"
                                required
                                placeholder=" "
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <label htmlFor="email" className="label-form">Email</label>
                            <span className="input-line"></span>
                        </div>

                        <div className="input-group">
                            <input
                                type="password"
                                id="password"
                                name="password"
                                required
                                placeholder=" "
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <label htmlFor="password" className="label-form">Senha</label>
                            <span className="input-line"></span>
                        </div>

                        <div className="form-actions">
                            <label className="remember-me">
                                <input type="checkbox" name="remember" id="remember" />
                                <span className="checkbox-custom"></span>
                                <span className="remember-text">Lembrar-me</span>
                            </label>
                            <a href="#" className="forgot-password">Esqueceu a senha?</a>
                        </div>

                        <button type="submit" className="btn-login">Entrar</button>
                    </form>
                </div>
            </div>
        </div>
    );
}