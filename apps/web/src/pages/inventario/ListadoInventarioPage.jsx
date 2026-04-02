import { useEffect, useState } from "react";

export default function ListadoInventarioPage() {
  const [insumos, setInsumos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [texto, setTexto] = useState("");
  const [estado, setEstado] = useState("");
  const token = localStorage.getItem("siget_token");
  const rol = localStorage.getItem("siget_user_role");

  useEffect(() => {
    fetchInsumos();
  }, [texto, estado]);

  async function fetchInsumos() {
    try {
      setLoading(true);

      const params = new URLSearchParams();
      if (texto) params.append("texto", texto);
      if (estado) params.append("estado", estado);

      const res = await fetch(`/api/insumos?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al cargar insumos");

      setInsumos(data.data || []);
    } catch (err) {
      setMsg(err.message);
    } finally {
      setLoading(false);
    }
  }

  //  Baja lógica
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

      setMsg("Insumo dado de baja correctamente.");
      fetchInsumos();
    } catch (err) {
      setMsg(err.message);
    }
  }

  //  Eliminación definitiva (solo ADMIN)
  async function eliminarFisico(id) {
    if (rol !== "ADMIN") return alert("No autorizado");

    if (!confirm("⚠ ESTA ACCIÓN ES DEFINITIVA. ¿Eliminar el insumo?")) return;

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

  if (loading) return <p>Cargando insumos...</p>;

  return (
    <div className="max-w-5xl">
      <h1 className="text-3xl font-bold mb-6">Listado de Inventario</h1>

      {msg && <p className="mb-4 text-sm text-green-600">{msg}</p>}

      {/* Filtros */}
      <div className="flex gap-4 mb-6">
        <input
          placeholder="Buscar..."
          className="border px-3 py-2 rounded-lg w-64"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />

        <select
          className="border px-3 py-2 rounded-lg"
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
        >
          <option value="">Estado (todos)</option>
          <option value="DISPONIBLE">DISPONIBLE</option>
          <option value="ASIGNADO">ASIGNADO</option>
          <option value="BAJA">BAJA</option>
        </select>
      </div>

      {/* Tabla */}
      <div className="overflow-x-auto">
        <table className="w-full bg-white shadow rounded-xl">
          <thead className="bg-purple-600 text-white">
            <tr>
              <th className="p-3 text-left">Tipo</th>
              <th className="p-3 text-left">Marca</th>
              <th className="p-3 text-left">Modelo</th>
              <th className="p-3 text-left">Código</th>
              <th className="p-3 text-left">Estado</th>
              <th className="p-3 text-left">Stock</th>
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
                <td className="p-3">{i.estado}</td>
                <td className="p-3">{i.stock}</td>

                <td className="p-3 flex gap-2">

                  {/* Editar */}
                  <button
                    className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
                    onClick={() => alert("Luego agregamos la edición")}
                  >
                    Editar
                  </button>

                  {/* Baja lógica */}
                  {(rol === "ADMIN" || rol === "TECNICO") && i.estado !== "BAJA" && (
                    <button
                      className="px-3 py-1 bg-yellow-500 text-white rounded-lg text-sm hover:bg-yellow-600"
                      onClick={() => darDeBaja(i.id)}
                    >
                      Dar de baja
                    </button>
                  )}

                  {/* Eliminación física — solo ADMIN */}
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
