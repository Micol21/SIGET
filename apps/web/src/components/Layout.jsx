import { Link, Outlet, useNavigate } from "react-router-dom";
import {
  Home,
  Package,
  Truck,
  Undo2,
  Users,
  LogOut,
  UserCircle,
  Settings,
  HelpCircle,
  BarChart3
} from "lucide-react";

export default function Layout() {
  const navigate = useNavigate();
  const role = localStorage.getItem("siget_user_role"); 

  function handleLogout() {
    localStorage.removeItem("siget_token");
    localStorage.removeItem("siget_user_id");
    localStorage.removeItem("siget_user_role");
    navigate("/");
  }

  return (
    <div className="flex min-h-screen bg-slate-100">

      {/* SIDEBAR */}
      <aside className="w-64 bg-purple-600 text-white flex flex-col py-6 px-4">
        <h2 className="text-2xl font-semibold mb-8 ml-2">SIGET</h2>

        <nav className="flex-1 space-y-2">

          {/* TODOS ven Dashboard */}
          <SidebarLink to="/dashboard" text="Dashboard" icon={<Home size={18} />} />

          
          {/* ADMIN todo el menú completo */}
          {role === "ADMIN" && (
            <>
              <SidebarLink to="/inventario" text="Inventario" icon={<Package size={18} />} />
              <SidebarLink to="/entregas" text="Entregas" icon={<Truck size={18} />} />
              <SidebarLink to="/devoluciones" text="Devoluciones" icon={<Undo2 size={18} />} />
              <SidebarLink to="/tecnicos" text="Técnicos" icon={<Users size={18} />} />
              <SidebarLink to="/usuarios" text="Usuarios" icon={<Users size={18} />} />
                <SidebarLink to="/reportes" text="Reportes" icon={<BarChart3 size={18} />} /> 

            </>
          )}

          
          {/* TÉCNICO : inventario + entregas + devoluciones */}
          
          {role === "TECNICO" && (
            <>
              <SidebarLink to="/inventario" text="Inventario" icon={<Package size={18} />} />
              <SidebarLink to="/entregas" text="Entregas" icon={<Truck size={18} />} />
              <SidebarLink to="/devoluciones" text="Devoluciones" icon={<Undo2 size={18} />} />
            </>
          )}

         
          {/* USUARIO : entregas + devoluciones sólo propias */}
         
          {role === "USUARIO" && (
            <>
              <SidebarLink to="/mis-entregas" text="Mis entregas" icon={<Truck size={18} />} />
              <SidebarLink to="/mis-devoluciones" text="Mis devoluciones" icon={<Undo2 size={18} />} />
            </>
          )}

          
          {/* TODOS los roles ven: Perfil – Configuración – Ayuda */}
        
          <SidebarLink to="/perfil" text="Mi perfil" icon={<UserCircle size={18} />} />
          <SidebarLink to="/configuracion" text="Configuración" icon={<Settings size={18} />} />
          <SidebarLink to="/ayuda" text="Ayuda" icon={<HelpCircle size={18} />} />

        </nav>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 mt-auto px-3 py-2 text-sm rounded-lg hover:bg-purple-700 transition"
        >
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {/* CONTENIDO */}
      <main className="flex-1 p-10">
        <Outlet />
      </main>
    </div>
  );
}

function SidebarLink({ to, text, icon }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-purple-700 transition"
    >
      {icon}
      <span>{text}</span>
    </Link>
  );
}
