import { useEffect, useState } from "react";

export default function BajaInsumoPage() {
  const [insumos, setInsumos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  const token = localStorage.getItem("siget_token");
  const rol = localStorage.getItem("siget_user_role");

  useEffect(() => {
    fetchInsumos();
  }, []);

  async function fetchInsumos() {
    try {
      setLoading(true);
      const res = await fetch("/api/insumos", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al obtener insumos");

      // Solo mostramos insumos DISPONIBLES y BAJA
      const filtrados = (data.data || []).filter(
        (i) => i.estado === "DISPONIBLE" || i.estado === "BAJA"
      );

      setInsumos(filtrados);
    } catch (err) {
      setMsg(err.message);
    } finally {
      setLoading(false);
    }
  }

  //  BAJA LÓGICA
  async function darDeBaja(id) {
    if (!confirm("¿Seguro que querés dar de baja este insumo?")) return;

    try {
      const res = await fetch(`/api/insumos/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ estado: "BAJA" }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al dar de baja");

      setMsg("Insumo marcado como BAJA.");
      fetchInsumos();
    } catch (err) {
      setMsg(err.message);
    }
  }

  // RESTAURAR UN INSUMO (volver a DISPONIBLE)
  async function restaurar(id) {
    if (!confirm("¿Restaurar este insumo? Volverá a estar disponible.")) return;

    try {
      const res = await fetch(`/api/insumos/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ estado: "DISPONIBLE" }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al restaurar insumo");

      setMsg("Insumo restaurado correctamente.");
      fetchInsumos();
    } catch (err) {
      setMsg(err.message);
    }
  }

  // ELIMINACIÓN DEFINITIVA (solo ADMIN)
  async function eliminarFisico(id) {
    if (rol !== "ADMIN")
      return alert("No autorizado. Solo ADMIN puede eliminar físicamente.");

    if (!confirm("⚠ Esta acción es PERMANENTE. ¿Eliminar insumo?")) return;

    try {
      const res = await fetch(`/api/insumos/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al eliminar insumo");

      setMsg("Insumo eliminado permanentemente.");
      fetchInsumos();
    } catch (err) {
      setMsg(err.message);
    }
  }

  if (loading) return <p>Cargando...</p>;

  return (
    <div className="max-w-5xl">
      <h1 className="text-3xl font-bold mb-6">Baja de Insumos</h1>

      {msg && <p className="mb-4 text-sm text-green-600">{msg}</p>}

      <div className="overflow-x-auto">
        <table className="w-full bg-white shadow rounded-xl">
          <thead className="bg-purple-600 text-white">
            <tr>
              <th className="p-3 text-left">Tipo</th>
              <th className="p-3 text-left">Marca</th>
              <th className="p-3 text-left">Modelo</th>
              <th className="p-3 text-left">Código</th>
              <th className="p-3 text-left">Estado</th>
              <th className="p-3 text-left">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {insumos.map((i) => (
              <tr key={i.id} className="border-b hover:bg-slate-50">
                <td className="p-3">{i.tipo}</td>
                <td className="p-3">{i.marca}</td>
                <td className="p-3">{i.modelo}</td>
                <td className="p-3">{i.codigo}</td>
                <td className="p-3 font-semibold">{i.estado}</td>

                <td className="p-3 flex gap-2">

                  {/* Dar de baja */}
                  {(rol === "ADMIN" || rol === "TECNICO") &&
                    i.estado === "DISPONIBLE" && (
                      <button
                        className="px-3 py-1 bg-yellow-500 text-white rounded-lg text-sm hover:bg-yellow-600"
                        onClick={() => darDeBaja(i.id)}
                      >
                        Dar de baja
                      </button>
                    )}

                  {/* Restaurar */}
                  {(rol === "ADMIN" || rol === "TECNICO") &&
                    i.estado === "BAJA" && (
                      <button
                        className="px-3 py-1 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700"
                        onClick={() => restaurar(i.id)}
                      >
                        Restaurar
                      </button>
                    )}

                  {/* Eliminación física */}
                  {rol === "ADMIN" && (
                    <button
                      className="px-3 py-1 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700"
                      onClick={() => eliminarFisico(i.id)}
                    >
                      Eliminar
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
