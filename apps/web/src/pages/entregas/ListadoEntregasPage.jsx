import { useEffect, useState } from "react";
import axios from "axios";

export default function ListadoEntregasPage() {
  const [entregas, setEntregas] = useState([]);
  const [loading, setLoading] = useState(true);

  const [estado, setEstado] = useState("");

  const token = localStorage.getItem("siget_token");

  useEffect(() => {
    fetchEntregas();
  }, [estado]);

  async function fetchEntregas() {
    try {
      setLoading(true);

      const params = {};
      if (estado) params.estado = estado;

      const headers = { Authorization: `Bearer ${token}` };

      const res = await axios.get("/api/entregas", { params, headers });
      setEntregas(res.data.items || []);

    } catch (err) {
      console.error(err);
      alert("Error al cargar entregas.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <p>Cargando entregas...</p>;

  return (
    <div className="max-w-5xl">

      <h1 className="text-3xl font-bold mb-6">Listado de Entregas</h1>

      {/* FILTRO SOLO POR ESTADO */}
      <div className="flex gap-4 mb-6">
        <select
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
          className="border px-3 py-2 rounded-lg"
        >
          <option value="">Estado (todos)</option>
          <option value="NUEVA">NUEVA</option>
          <option value="ENTREGADA">ENTREGADA</option>
          <option value="ANULADA">ANULADA</option>
        </select>
      </div>

      {/* TABLA */}
      <div className="overflow-x-auto">
        <table className="w-full bg-white shadow rounded-xl">
          <thead className="bg-purple-600 text-white">
            <tr>
              <th className="p-3 text-left">Fecha</th>
              <th className="p-3 text-left">Usuario</th>
              <th className="p-3 text-left">Técnico</th>
              <th className="p-3 text-left">Estado</th>
            </tr>
          </thead>

          <tbody>
            {entregas.map((e) => (
              <tr key={e._id} className="border-b hover:bg-purple-50">
                <td className="p-3">{new Date(e.fecha).toLocaleString()}</td>
                <td className="p-3">
                  {e.usuario?.nombre} ({e.usuario?.username})
                </td>
                <td className="p-3">
                  {e.tecnico?.nombre} ({e.tecnico?.legajo})
                </td>
                <td className="p-3 font-semibold">{e.estado}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}
