import { Link } from "react-router-dom";

export default function Dashboard() {
  const role = localStorage.getItem("siget_user_role");

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold mb-4">Panel Principal</h1>

      <p className="text-slate-600 mb-8">
        Bienvenida a SIGET. Seleccioná una sección del menú.
      </p>

      <div className="space-y-4">

        
        {/* ADMIN : todas las tarjetas */}
        {role === "ADMIN" && (
          <>
            <Link
              to="/inventario"
              className="block bg-white p-5 rounded-xl shadow hover:shadow-md border-l-4 border-purple-500"
            >
              <h3 className="font-semibold text-purple-600">Inventario</h3>
              <p className="text-sm text-slate-600">Gestión de insumos, altas y bajas.</p>
            </Link>

            <Link
              to="/entregas"
              className="block bg-white p-5 rounded-xl shadow hover:shadow-md border-l-4 border-purple-500"
            >
              <h3 className="font-semibold text-purple-600">Entregas</h3>
              <p className="text-sm text-slate-600">Asignación de equipos y materiales.</p>
            </Link>

            <Link
              to="/devoluciones"
              className="block bg-white p-5 rounded-xl shadow hover:shadow-md border-l-4 border-purple-500"
            >
              <h3 className="font-semibold text-purple-600">Devoluciones</h3>
              <p className="text-sm text-slate-600">Recepción y control de insumos.</p>
            </Link>

            <Link
              to="/tecnicos"
              className="block bg-white p-5 rounded-xl shadow hover:shadow-md border-l-4 border-purple-500"
            >
              <h3 className="font-semibold text-purple-600">Técnicos</h3>
              <p className="text-sm text-slate-600">Administración y consulta de técnicos.</p>
            </Link>

            <Link
                to="/usuarios"
                className="block bg-white p-5 rounded-xl shadow hover:shadow-md border-l-4 border-purple-500"
              >
                <h3 className="font-semibold text-purple-600">Usuarios</h3>
                <p className="text-sm text-slate-600">
                  Administración de usuarios y roles.
                </p>
            </Link>

          </>
        )}

        
        {/* TECNICO : inventario + entregas + devoluciones */}
        {role === "TECNICO" && (
          <>
            <Link
              to="/inventario"
              className="block bg-white p-5 rounded-xl shadow hover:shadow-md border-l-4 border-purple-500"
            >
              <h3 className="font-semibold text-purple-600">Inventario</h3>
              <p className="text-sm text-slate-600">Gestión de insumos, altas y bajas.</p>
            </Link>

            <Link
              to="/entregas"
              className="block bg-white p-5 rounded-xl shadow hover:shadow-md border-l-4 border-purple-500"
            >
              <h3 className="font-semibold text-purple-600">Entregas</h3>
              <p className="text-sm text-slate-600">Asignación de equipos y materiales.</p>
            </Link>

            <Link
              to="/devoluciones"
              className="block bg-white p-5 rounded-xl shadow hover:shadow-md border-l-4 border-purple-500"
            >
              <h3 className="font-semibold text-purple-600">Devoluciones</h3>
              <p className="text-sm text-slate-600">Recepción y control de insumos.</p>
            </Link>
          </>
        )}

        
        {/* USUARIO : solo tarjetas de entregas y devoluciones */}
        {role === "USUARIO" && (
          <>
            <Link
              to="/mis-entregas"
              className="block bg-white p-5 rounded-xl shadow hover:shadow-md border-l-4 border-purple-500"
            >
              <h3 className="font-semibold text-purple-600">Mis Entregas</h3>
              <p className="text-sm text-slate-600">Historial de tus entregas.</p>
            </Link>

            <Link
              to="/mis-devoluciones"
              className="block bg-white p-5 rounded-xl shadow hover:shadow-md border-l-4 border-purple-500"
            >
              <h3 className="font-semibold text-purple-600">Mis Devoluciones</h3>
              <p className="text-sm text-slate-600">Historial de tus devoluciones.</p>
            </Link>
          </>
        )}

      </div>
    </div>
  );
}
