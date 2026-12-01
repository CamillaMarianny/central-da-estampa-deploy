import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { api } from '../services/api';

// Valores usados enquanto a API carrega (ou se ela falhar)
const PADRAO = {
    endereco: 'Mercado do Núcleo Bandeirante Piso inferior\nBox 70/72, Brasília - DF, 7071500',
    horario: 'Segunda a Sexta das 09:30 - 17:30',
    email: 'estampacentral@gmail.com',
};

export default function Footer() {
    const location = useLocation();

    // Dados da loja vindos do Django (configurados no painel)
    const [loja, setLoja] = useState(PADRAO);

    useEffect(() => {
        api.buscarConfiguracao()
            .then((c) => setLoja({
                endereco: c.endereco || PADRAO.endereco,
                horario: c.horario || PADRAO.horario,
                email: c.email || PADRAO.email,
            }))
            .catch(() => { /* mantém os valores padrão */ });
    }, [location.pathname]);

    // Não renderiza o Footer (nenhuma variação) nas rotas de admin ou login
    if (
        location.pathname.startsWith('/admin') ||
        location.pathname.includes('login')
    ) {
        return null;
    }

    // Verifica se estamos na página inicial (Home)
    const isHomePage = location.pathname === '/';

    return (
        <footer>
            {/* Só mostra esta faixa de informações se NÃO estiver na Home */}
            {!isHomePage && (
                <div className="footer-info-bar">
                    <img
                        src="img/logo_central_da_estampa.jpg"
                        alt="Logo Central da Estampa"
                        className="footer-logo"
                    />

                    <div className="footer-contacts">
                        {/* Endereço */}
                        <div className="footer-contact-item">
                            <svg xmlns="http://www.w3.org/2000/svg" className="footer-icon" viewBox="0 -960 960 960">
                                <path d="M480-480q33 0 56.5-23.5T560-560q0-33-23.5-56.5T480-640q-33 0-56.5 23.5T400-560q0 33 23.5 56.5T480-480Zm0 294q122-112 181-203.5T720-552q0-109-69.5-178.5T480-800q-101 0-170.5 69.5T240-552q0 71 59 162.5T480-186Zm0 106Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552q0 100-79.5 217.5T480-80Zm0-480Z" />
                            </svg>
                            <div>
                                <h4>Endereço</h4>
                                {loja.endereco.split('\n').map((linha, i) => <p key={i}>{linha}</p>)}
                            </div>
                        </div>

                        {/* Horário */}
                        <div className="footer-contact-item">
                            <svg xmlns="http://www.w3.org/2000/svg" className="footer-icon" viewBox="0 -960 960 960">
                                <path d="m612-292 56-56-148-148v-184h-80v216l172 172ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z" />
                            </svg>
                            <div>
                                <h4>Horário</h4>
                                <p>{loja.horario}</p>
                            </div>
                        </div>

                        {/* E-mail */}
                        <div className="footer-contact-item">
                            <svg xmlns="http://www.w3.org/2000/svg" className="footer-icon" viewBox="0 -960 960 960">
                                <path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm320-280L160-640v400h640v-400L480-440Zm0-80 320-200H160l320 200Z" />
                            </svg>
                            <div>
                                <h4>E-mail</h4>
                                <a href={`mailto:${loja.email}`}>{loja.email}</a>
                            </div>
                        </div>

                        {/* Instagram */}
                        <div className="footer-contact-item">
                            <svg xmlns="http://www.w3.org/2000/svg" className="footer-icon" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                            </svg>
                            <div>
                                <h4>Instagram</h4>
                                <a href="https://www.instagram.com/central_das_estampas/" target="_blank" rel="noopener noreferrer">
                                    @central_das_estampas
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Barra inferior de Copyright (Aparece em todas as páginas) */}
            <div className="footer-bottom">
                <p className="footer-copy">
                    © 2026 Central da Estampa. Todos os direitos reservados.</p>
                <p className="footer-group">Desenvolvido por Grupo 4</p>
            </div>
        </footer>
    );
}