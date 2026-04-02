import { useEffect, useState } from "react";
import axios from "axios";

export default function ConfirmarEntregaPage() {
  const [entregas, setEntregas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busqueda, setBusqueda] = useState(""); // filtro por usuario / técnico

  const [mensajeOk, setMensajeOk] = useState("");
  const [mensajeError, setMensajeError] = useState("");

  // para la confirmación bonita (sin window.confirm)
  const [pendienteConfirmId, setPendienteConfirmId] = useState(null);
  const [pendienteConfirmResumen, setPendienteConfirmResumen] = useState("");

  const token = localStorage.getItem("siget_token");

  useEffect(() => {
    cargarEntregas();
  }, []);

  async function cargarEntregas() {
    try {
      setLoading(true);
      // no tocamos mensajeOk para que se vea luego de confirmar
      setMensajeError("");

      const headers = { Authorization: `Bearer ${token}` };

      // Sólo entregas NUEVAS
      const res = await axios.get("/api/entregas", {
        params: { estado: "NUEVA" },
        headers,
      });

      setEntregas(res.data.items || []);
    } catch (err) {
      console.error(err);
      setMensajeError("Error al cargar las entregas pendientes.");
    } finally {
      setLoading(false);
    }
  }

  async function confirmarEntrega(id) {
    try {
      setMensajeOk("");
      setMensajeError("");

      const headers = { Authorization: `Bearer ${token}` };
      const res = await axios.patch(`/api/entregas/${id}/confirmar`, {}, { headers });
      console.log("CONFIRMADA ==> ", res.data);

      // recargamos la tabla
      await cargarEntregas();
      // luego mostramos el mensaje de éxito
      setMensajeOk("La entrega se confirmó correctamente y se descontó el stock.");
    } catch (err) {
      console.error(err);
      setMensajeError(
        err.response?.data?.message || "Error al confirmar la entrega."
      );
    }
  }

  // Arma la “pregunta” de confirmación sin usar window.confirm
  function pedirConfirmacion(entrega) {
    setPendienteConfirmId(entrega.id);
    const resumenItems = entrega.items
      ?.map((it) => `${it.cantidad} x ${it.insumo?.modelo || ""}`)
      .join(" · ");

    const resumen = `${entrega.usuario?.nombre || ""} → ${
      entrega.tecnico?.nombre || ""
    }${resumenItems ? " · " + resumenItems : ""}`;

    setPendienteConfirmResumen(resumen);
  }

  // Filtro en memoria por usuario / técnico
  const texto = busqueda.toLowerCase();
  const entregasFiltradas = entregas.filter((e) => {
    if (!texto) return true;
    const usuarioNombre = e.usuario?.nombre?.toLowerCase() || "";
    const usuarioUser = e.usuario?.username?.toLowerCase() || "";
    const tecnicoNombre = e.tecnico?.nombre?.toLowerCase() || "";
    return (
      usuarioNombre.includes(texto) ||
      usuarioUser.includes(texto) ||
      tecnicoNombre.includes(texto)
    );
  });

  return (
    <div className="max-w-6xl">
      <h1 className="text-3xl font-bold mb-6">Confirmar Entrega</h1>

      {/* MENSAJE ÉXITO */}
      {mensajeOk && (
        <div className="mb-4 flex items-start gap-3 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 shadow-sm">
          <span className="mt-0.5 text-lg">✔</span>
          <div className="flex-1">
            <p className="font-semibold">Operación exitosa</p>
            <p>{mensajeOk}</p>
          </div>
          <button
            onClick={() => setMensajeOk("")}
            className="ml-3 text-xs font-medium text-emerald-700 hover:underline"
          >
            Cerrar
          </button>
        </div>
      )}

      {/* MENSAJE ERROR */}
      {mensajeError && (
        <div className="mb-4 flex items-start gap-3 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900 shadow-sm">
          <span className="mt-0.5 text-lg">⚠</span>
          <div className="flex-1">
            <p className="font-semibold">No se pudo confirmar la entrega</p>
            <p>{mensajeError}</p>
          </div>
          <button
            onClick={() => setMensajeError("")}
            className="ml-3 text-xs font-medium text-red-700 hover:underline"
          >
            Cerrar
          </button>
        </div>
      )}

      {/* CONFIRMACIÓN BONITA */}
      {pendienteConfirmId && (
        <div className="mb-4 flex items-start gap-3 rounded-lg border border-indigo-300 bg-indigo-50 px-4 py-3 text-sm text-indigo-900 shadow-sm">
          <span className="mt-0.5 text-lg">❗</span>
          <div className="flex-1">
            <p className="font-semibold">Confirmar entrega</p>
            <p>¿Confirmar esta entrega y descontar stock?</p>
            {pendienteConfirmResumen && (
              <p className="text-xs mt-1 text-indigo-800">
                {pendienteConfirmResumen}
              </p>
            )}

            <div className="mt-3 flex gap-2">
              <button
                onClick={() => {
                  const id = pendienteConfirmId;
                  setPendienteConfirmId(null);
                  confirmarEntrega(id);
                }}
                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs"
              >
                Sí, confirmar
              </button>
              <button
                onClick={() => setPendienteConfirmId(null)}
                className="border border-indigo-300 text-indigo-800 px-3 py-1 rounded text-xs hover:bg-indigo-100"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filtro por texto */}
      <div className="mb-6 flex gap-3 items-center">
        <input
          className="border p-2 rounded-lg w-96"
          placeholder="Buscar por usuario o técnico..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {loading ? (
        <p>Cargando...</p>
      ) : entregasFiltradas.length === 0 ? (
        <p>No hay entregas NUEVAS para confirmar.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white shadow rounded-xl">
            <thead className="bg-purple-600 text-white">
              <tr>
                <th className="p-3 text-left">Fecha</th>
                <th className="p-3 text-left">Usuario</th>
                <th className="p-3 text-left">Técnico</th>
                <th className="p-3 text-left">Items</th>
                <th className="p-3 text-left">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {entregasFiltradas.map((e) => (
                <tr key={e.id} className="border-b hover:bg-slate-50">
                  <td className="p-3">
                    {e.fecha ? new Date(e.fecha).toLocaleString() : "-"}
                  </td>
                  <td className="p-3">
                    {e.usuario?.nombre} ({e.usuario?.username})
                  </td>
                  <td className="p-3">
                    {e.tecnico?.nombre} ({e.tecnico?.legajo})
                  </td>
                  <td className="p-3">
                    {e.items?.map((it, idx) => (
                      <div key={idx} className="text-sm">
                        {it.cantidad} x {it.insumo?.modelo} ({it.insumo?.codigo})
                      </div>
                    ))}
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => pedirConfirmacion(e)}
                      className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg text-sm"
                    >
                      Confirmar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
