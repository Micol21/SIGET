import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./pages/usuarios/LoginPage.jsx";
import RegisterPage from "./pages/usuarios/RegisterPage.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import InventarioPage from "./pages/inventario/InventarioPage.jsx";
import EntregasPage from "./pages/entregas/EntregasPage.jsx";
import DevolucionesPage from "./pages/devoluciones/DevolucionesPage.jsx";
import TecnicosPage from "./pages/tecnicos/TecnicosPage.jsx";
import UsuariosPage from "./pages/usuarios/UsuariosPage.jsx";
import ReportesPage from "./pages/reportes/ReportesPage.jsx";
import MisEntregasPage from "./pages/usuarios/MisEntregasPage.jsx";
import MisDevolucionesPage from "./pages/usuarios/MisdevolucionesPage.jsx";


// Subpáginas de Inventario 
import ListadoInventarioPage from "./pages/inventario/ListadoInventarioPage.jsx";
import AltaInsumoPage from "./pages/inventario/AltaInsumoPage.jsx";
import BajaInsumoPage from "./pages/inventario/BajaInsumoPage.jsx";


// Subpáginas de entregas
import RegistrarEntregaPage from "./pages/entregas/RegistrarEntregaPage.jsx";
import ListadoEntregasPage from "./pages/entregas/ListadoEntregasPage.jsx";
import ConfirmarEntregaPage from "./pages/entregas/ConfirmarEntregaPage.jsx";
import AnularEntregaPage from "./pages/entregas/AnularEntregaPage.jsx";

import PrivateRoute from "./components/PrivateRoute.jsx";
import PublicRoute from "./components/PublicRoute.jsx";
import Layout from "./components/Layout.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Rutas públicas */}
        <Route element={<PublicRoute />}>
          <Route path="/" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        {/* Rutas privadas */}
        <Route element={<PrivateRoute />}>
          <Route element={<Layout />}>

            <Route path="/dashboard" element={<Dashboard />} />

            {/* Inventario */}
            <Route path="/inventario" element={<InventarioPage />} />
            <Route path="/inventario/listado" element={<ListadoInventarioPage />} />
            <Route path="/inventario/alta" element={<AltaInsumoPage />} />
            <Route path="/inventario/baja" element={<BajaInsumoPage />} />
            <Route path="/reportes" element={<ReportesPage />} />

            {/* Devoluciones */}
            <Route path="/devoluciones" element={<DevolucionesPage />} />

            {/* Técnicos */}
            <Route path="/tecnicos" element={<TecnicosPage />} />

            {/* Usuarios */}
            <Route path="/usuarios" element={<UsuariosPage />} />
            <Route path="/mis-entregas" element={<MisEntregasPage />} />
            <Route path="/mis-devoluciones" element={<MisDevolucionesPage />} />


            {/* ENTREGAS */}
            <Route path="/entregas" element={<EntregasPage />} />
            <Route path="/entregas/registrar" element={<RegistrarEntregaPage />} />
            <Route path="/entregas/listado" element={<ListadoEntregasPage />} />
            <Route path="/entregas/confirmar" element={<ConfirmarEntregaPage />} />
            <Route path="/entregas/anular" element={<AnularEntregaPage />} />

          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
