export default function MisDevolucionesPage() {
  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold mb-4">Mis Devoluciones</h1>
      <p className="text-slate-600 mb-6">
        En esta sección vas a poder ver todas las devoluciones registradas a tu nombre.
      </p>

      <div className="bg-white border border-dashed border-purple-300 rounded-2xl p-8 shadow-sm text-center">
        <div className="text-4xl mb-3"></div>
        <h2 className="text-xl font-semibold mb-2 text-purple-700">
          Módulo en construcción
        </h2>
        <p className="text-sm text-slate-600">
          Próximamente vas a poder consultar el detalle de cada devolución, fechas,
          insumos involucrados y estado.
        </p>
        <p className="text-sm text-slate-500 mt-3">
          Mientras tanto, las devoluciones pueden gestionarse desde el módulo general de{" "}
          <b>Devoluciones</b>.
        </p>
      </div>
    </div>
  );
}
