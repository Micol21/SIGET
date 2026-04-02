export default function MisEntregasPage() {
  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold mb-4">Mis Entregas</h1>
      <p className="text-slate-600 mb-6">
        Aquí vas a poder consultar el historial de entregas asignadas a tu usuario.
      </p>

      <div className="bg-white border border-dashed border-purple-300 rounded-2xl p-8 shadow-sm text-center">
        <div className="text-4xl mb-3"></div>
        <h2 className="text-xl font-semibold mb-2 text-purple-700">
          Módulo en construcción
        </h2>
        <p className="text-sm text-slate-600">
          Estamos trabajando para que puedas ver tus entregas con más detalle:
          filtros por fecha, técnico, estado y mucho más.
        </p>
        <p className="text-sm text-slate-500 mt-3">
          Por ahora, podés consultar la información desde el área de <b>Entregas</b> del sistema.
        </p>
      </div>
    </div>
  );
}
