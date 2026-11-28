import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Sobre from './pages/Sobre';
import Produtos from './pages/Produtos';
import ProdutoDetalhe from './pages/ProdutoDetalhe';
import ResumoPedido from './pages/ResumoPedido';
import AdminLogin from './pages/Admin/AdminLogin';
import { CartProvider } from './context/CartContext';
import { api } from "./services/api";

export default function App() {
  useEffect(() => {
    api.listarProdutos()
      .then((dados) => console.log("Conectado com sucesso! Produtos:", dados))
      .catch((erro) => console.error("Erro na conexão:", erro));
  }, []);

  return (
    <CartProvider> {/* O PROVEDOR ABRAÇA TUDO! */}
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/produtos" element={<Produtos />} />
          <Route path="/produto/:id" element={<ProdutoDetalhe />} />
          <Route path="/resumo-pedido" element={<ResumoPedido />} />
          <Route path="/admin/login" element={<AdminLogin />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}
