import { Routes, Route, Navigate } from "react-router-dom";
import AdminPedidos from "../../pages/Admin/AdminPedidos";
import AdminConfiguracoes from "../../pages/Admin/AdminConfiguracoes";
import AdminResumoPedido from "../../pages/Admin/AdminResumoPedido";

// Rotas do Admin. No seu App.jsx principal, use UMA linha:
//   <Route path="/admin/*" element={<AdminRotas />} />
// (o caminho "/admin" tem que ser o mesmo de ROTA_BASE em adminDados.js)
export default function AdminRotas() {
    return (
        <Routes>
            <Route index element={<Navigate to="pedidos" replace />} />
            <Route path="pedidos" element={<AdminPedidos />} />
            <Route path="configuracoes" element={<AdminConfiguracoes />} />

            {/* Esta tela é do cliente: no seu projeto, pode ficar numa rota pública (ex.: "/resumo-pedido") */}
            <Route path="resumo-pedido" element={<AdminResumoPedido />} />

            {/* O "Como funciona" não tem rota: é uma seção, use <AdminComoFunciona /> dentro da Home.
          O popup também não: use <AdminConfirmarExclusao /> dentro da página de Produtos. */}
        </Routes>
    );
}