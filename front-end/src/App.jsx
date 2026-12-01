import { useEffect } from 'react';
import { Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import BotoesFlutuantes from './components/BotoesFlutuantes';
import Home from './pages/Home';
import Sobre from './pages/Sobre';
import Produtos from './pages/Produtos';
import ProdutoDetalhe from './pages/ProdutoDetalhe';
import ResumoPedido from './pages/ResumoPedido';
import Portfolio from './pages/Portfolio';
import AdminLogin from './pages/Admin/AdminLogin';
// import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminProdutos from "./pages/Admin/AdminProdutos";
import AdminAdicionarProdutos from "./pages/Admin/AdminAdicionarProdutos";
import AdminEditarProduto from "./pages/Admin/AdminEditarProdutos";
import AdminPedidos from './pages/Admin/AdminPedidos';
import AdminConfiguracoes from './pages/Admin/AdminConfiguracoes';
import AdminCategorias from "./pages/Admin/AdminCategorias";
import RotaProtegida from './components/admin/RotaProtegida';
import { CartProvider } from './context/CartContext';

export default function App() {
  const location = useLocation();
  const ehAdmin = location.pathname.startsWith('/admin');

  // Remove o padding-top do body nas páginas do painel Admin
  useEffect(() => {
    document.body.classList.toggle('modo-admin', ehAdmin);
    return () => document.body.classList.remove('modo-admin');
  }, [ehAdmin]);

  // Volta instantaneamente para o topo da tela sempre que mudar de página
  // (usa "instant" para não conflitar com o scroll-behavior: smooth do global.css)
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <CartProvider>
      {!ehAdmin && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/produto/:id" element={<ProdutoDetalhe />} />
        <Route path="/resumo-pedido" element={<ResumoPedido />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        {/* <Route path="/admin/*" element={<AdminLayout />} /> */}
        <Route
          path="/admin"
          element={
            <RotaProtegida>
              <Outlet />
            </RotaProtegida>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="produtos" element={<AdminProdutos />} />
          <Route path="categorias" element={<AdminCategorias />} />
          <Route path="produtos/novo" element={<AdminAdicionarProdutos />} />
          <Route path="produtos/:id/editar" element={<AdminEditarProduto />} />
          <Route path="pedidos" element={<AdminPedidos />} />
          <Route path="configuracoes" element={<AdminConfiguracoes />} />
        </Route>
      </Routes>
      {!ehAdmin && <BotoesFlutuantes />}
      {!ehAdmin && <Footer />}
    </CartProvider>
  );
}
