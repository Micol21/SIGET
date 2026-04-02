export default function ReportesPage() {
  return (
    <div className="max-w-6xl">
      
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Reportes</h1>
        <p className="text-slate-600 mt-1">
          Panel de indicadores generales de entregas, devoluciones e inventario.
        </p>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow p-4 border border-slate-100">
          <p className="text-xs font-semibold text-slate-500 uppercase">
            Entregas del mes
          </p>
          <p className="mt-2 text-3xl font-semibold text-purple-700">–</p>
          <p className="mt-1 text-xs text-slate-500">
            Total de entregas registradas en el período.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-4 border border-slate-100">
          <p className="text-xs font-semibold text-slate-500 uppercase">
            Devoluciones del mes
          </p>
          <p className="mt-2 text-3xl font-semibold text-purple-700">–</p>
          <p className="mt-1 text-xs text-slate-500">
            Cantidad de devoluciones asociadas a entregas.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-4 border border-slate-100">
          <p className="text-xs font-semibold text-slate-500 uppercase">
            Insumos con stock crítico
          </p>
          <p className="mt-2 text-3xl font-semibold text-purple-700">–</p>
          <p className="mt-1 text-xs text-slate-500">
            Insumos por debajo del nivel mínimo definido.
          </p>
        </div>
      </div>

      {/* Sección de lugar reservado para futuros gráficos / tablas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow p-5 border border-slate-100">
          <h2 className="text-lg font-semibold mb-2">
            Entregas por técnico
          </h2>
          <p className="text-sm text-slate-500">
            Aquí vas a poder visualizar un resumen de cuántas entregas realizó
            cada técnico en un período determinado.
          </p>
          <div className="mt-4 h-40 rounded-lg border border-dashed border-slate-300 flex items-center justify-center text-slate-400 text-sm">
            Gráfico en construcción
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-5 border border-slate-100">
          <h2 className="text-lg font-semibold mb-2">
            Entregas por tipo de insumo
          </h2>
          <p className="text-sm text-slate-500">
            Vista agrupada por categoría de insumo (notebooks, monitores,
            periféricos, etc.).
          </p>
          <div className="mt-4 h-40 rounded-lg border border-dashed border-slate-300 flex items-center justify-center text-slate-400 text-sm">
            Gráfico en construcción
          </div>
        </div>
      </div>

      
      <p className="mt-8 text-xs text-slate-500">
        * Esta sección de reportes está preparada para incorporar métricas y
        gráficos en futuras iteraciones del sistema SIGET.
      </p>
    </div>
  );
}
