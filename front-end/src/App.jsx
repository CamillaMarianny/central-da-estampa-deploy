import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Sobre from './pages/Sobre';
import Produtos from './pages/Produtos';
import ProdutoDetalhe from './pages/ProdutoDetalhe';
import ResumoPedido from './pages/ResumoPedido';
import Portfolio from './pages/Portfolio';
import AdminLogin from './pages/Admin/AdminLogin';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminProdutos from "./pages/Admin/AdminProdutos";
import AdminAdicionarProdutos from "./pages/Admin/AdminAdicionarProdutos";
import AdminEditarProduto from "./pages/Admin/AdminEditarProdutos";
import { CartProvider } from './context/CartContext';

export default function App() {
  return (
    <CartProvider> {/* O PROVEDOR ABRAÇA TUDO! */}
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/produto/:id" element={<ProdutoDetalhe />} />
        <Route path="/resumo-pedido" element={<ResumoPedido />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/*" element={<AdminLayout />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/produtos" element={<AdminProdutos />} />
        <Route path="/admin/produtos/novo" element={<AdminAdicionarProdutos />} />
        <Route path="/admin/produtos/:id/editar" element={<AdminEditarProduto />} />
      </Routes>
      <Footer />
    </CartProvider>
  );
}
