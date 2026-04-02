import { Link } from "react-router-dom";
import { ClipboardList, PlusCircle, MinusCircle } from "lucide-react";

export default function InventarioPage() {
  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">Gestión de Inventario</h1>

      <div className="space-y-4">

        {/* Listado de inventario */}
        <Link
          to="/inventario/listado"
          className="block bg-white p-5 rounded-xl shadow hover:shadow-md border-l-4 border-purple-500"
        >
          <h3 className="font-semibold text-purple-600 flex items-center gap-2">
            <ClipboardList size={20} />
            Listado de Inventario
          </h3>
          <p className="text-sm text-slate-600">
            Consultar el stock actual de todos los insumos.
          </p>
        </Link>

        {/* Alta de insumo */}
        <Link
          to="/inventario/alta"
          className="block bg-white p-5 rounded-xl shadow hover:shadow-md border-l-4 border-green-500"
        >
          <h3 className="font-semibold text-green-600 flex items-center gap-2">
            <PlusCircle size={20} />
            Alta de Insumo
          </h3>
          <p className="text-sm text-slate-600">
            Registrar un insumo nuevo en el sistema.
          </p>
        </Link>

        {/* Baja de insumo */}
        <Link
          to="/inventario/baja"
          className="block bg-white p-5 rounded-xl shadow hover:shadow-md border-l-4 border-red-500"
        >
          <h3 className="font-semibold text-red-600 flex items-center gap-2">
            <MinusCircle size={20} />
            Baja de Insumo
          </h3>
          <p className="text-sm text-slate-600">
            Dar de baja insumos del inventario.
          </p>
        </Link>

      </div>
    </div>
  );
}
