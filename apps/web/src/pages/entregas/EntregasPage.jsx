import { Link } from "react-router-dom";
import { PlusCircle, List, CheckCircle, Ban } from "lucide-react";

export default function EntregasPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Gestión de Entregas</h1>

      <div className="space-y-4 max-w-3xl">
        
        <CardLink 
          to="/entregas/registrar"
          title="Registrar Entrega"
          desc="Crear una nueva entrega de insumos a un técnico."
          icon={<PlusCircle size={22} />}
        />

        <CardLink 
          to="/entregas/listado"
          title="Listado de Entregas"
          desc="Consultar todas las entregas registradas."
          icon={<List size={22} />}
        />

        <CardLink 
          to="/entregas/confirmar"
          title="Confirmar Entrega"
          desc="Confirmar una entrega pendiente y descontar stock."
          icon={<CheckCircle size={22} />}
        />

        <CardLink 
          to="/entregas/anular"
          title="Anular Entrega"
          desc="Anular una entrega registrada (solo ADMIN)."
          icon={<Ban size={22} />}
        />
      </div>
    </div>
  );
}

function CardLink({ to, title, desc, icon }) {
  return (
    <Link
      to={to}
      className="block border rounded-xl p-5 bg-white hover:shadow-lg transition"
    >
      <div className="flex items-center gap-3">
        <div className="text-purple-600">{icon}</div>
        <div>
          <h2 className="text-xl font-semibold">{title}</h2>
          <p className="text-gray-600">{desc}</p>
        </div>
      </div>
    </Link>
  );
}
