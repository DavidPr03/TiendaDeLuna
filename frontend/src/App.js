// src/App.js
import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './auth/ProtectedRoute';
import { ROLES } from './auth/roles';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';
import Registro from './pages/Registro';
import EditorPage from './pages/EditorPage';
import NoAccessPage from './pages/NoAccessPage';
import UserPage from './pages/UserPage';
import ComercioPage from './pages/comercio';
import ServiciosPage from './pages/servicios';
import Camisaspage from './pages/camisas';
import PersonalizaCamisa from './pages/personalizascamisa';
import Personalizarvasos from './pages/personalizarvasos';
import Personalizartazas from './pages/personalizartazas';
import Personalizargorras from './pages/personalizargorras';
import Personalizarllaveros from './pages/personalizarllaveros';
import Reseñaspage from './pages/reseñas';
import GorrasPage from './pages/gorras';
import LlaverosPage from './pages/llaveros';
import TerminosPage from './pages/terminos';
import TazasPage from './pages/tazas';
import OtrosPage from './pages/otros';
import VasosPage from './pages/vasos';
import ContactoPage from './pages/contacto';
import CarritoPage from './pages/carrito';
import CarritosinsesionPage from './pages/carritosinsesion';
import PasarelaPagoPage from './pages/pasarellapago';
import AvisoDePrivacidad from './pages/avisodeprivacidad';
import Inventario from "./pages/CSM/inventario";
import Proveedores from "./pages/CSM/proveedores";
import Produccion from "./pages/CSM/produccion";
import Distribucion from "./pages/CSM/distribucion";
import Ventas from "./pages/CSM/ventas";
import RegisterPage from './pages/Registro';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
            <AdminPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/editor"
        element={
          <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.EDITOR]}>
            <EditorPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/user"
        element={
          <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.EDITOR, ROLES.USER]}>
            <UserPage />
          </ProtectedRoute>
        }
      />

      {/* Rutas limpias y consistentes */}
      <Route path="/user" element={<UserPage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="/editor" element={<EditorPage />} />
      <Route path="/registro" element={<Registro />} />
      <Route path="/pasarellapago" element={<PasarelaPagoPage />} />
      <Route path="/avisodeprivacidad" element={<AvisoDePrivacidad />} />
      <Route path="/comercio" element={<ComercioPage />} />
      <Route path="/servicios" element={<ServiciosPage />} />
      <Route path="/contacto" element={<ContactoPage />} />
      <Route path="/carrito" element={<CarritoPage />} />
      <Route path="/llaveros" element={<LlaverosPage />} />
      <Route path="/camisas" element={<Camisaspage />} />
      <Route path="/personalizascamisa" element={<PersonalizaCamisa />} />
      <Route path="/personalizarvasos" element={<Personalizarvasos />} />
      <Route path="/personalizartazas" element={<Personalizartazas />} />
      <Route path="/personalizargorras" element={<Personalizargorras />} />
      <Route path="/personalizarllaveros" element={<Personalizarllaveros />} />
      <Route path="/reseñas" element={<Reseñaspage />} />
      <Route path="/gorras" element={<GorrasPage />} />
      <Route path="/tazas" element={<TazasPage />} />
      <Route path="/vasos" element={<VasosPage />} />
      <Route path="/otros" element={<OtrosPage />} />
      <Route path="/carritosinsesion" element={<CarritosinsesionPage />} />
      <Route path="/terminos" element={<TerminosPage />} />
      <Route path="/no-access" element={<NoAccessPage />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
      <Route path="/proveedores" element={<Proveedores />} />
        <Route path="/inventario" element={<Inventario />} />
        <Route path="/produccion" element={<Produccion />} />
        <Route path="/distribucion" element={<Distribucion />} />
        <Route path="/ventas" element={<Ventas />} />
    </Routes>
  );
}

export default App;