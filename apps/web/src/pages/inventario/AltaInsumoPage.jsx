import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AltaInsumoPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("siget_token");

  const [form, setForm] = useState({
    tipo: "",
    marca: "",
    modelo: "",
    codigo: "",
    stock: 0,
    ubicacion: "",
    observaciones: "",
  });

  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    try {
      const res = await fetch("/api/insumos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al crear insumo");

      setMsg("Insumo creado correctamente.");
      setTimeout(() => navigate("/inventario/listado"), 1200);
    } catch (err) {
      setMsg(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Alta de Insumo</h1>

      {msg && <p className="mb-4 text-green-600">{msg}</p>}

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow space-y-4"
      >
        <div>
          <label className="block text-sm mb-1">Tipo *</label>
          <input
            required
            name="tipo"
            value={form.tipo}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg"
            placeholder="Ej: Notebook, Cable, Monitor…"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Marca</label>
            <input
              name="marca"
              value={form.marca}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Modelo</label>
            <input
              name="modelo"
              value={form.modelo}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm mb-1">Código *</label>
          <input
            required
            name="codigo"
            value={form.codigo}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg"
            placeholder="Código único del insumo"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Stock inicial</label>
          <input
            type="number"
            name="stock"
            value={form.stock}
            onChange={handleChange}
            min="0"
            className="w-full border px-3 py-2 rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Ubicación</label>
          <input
            name="ubicacion"
            value={form.ubicacion}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg"
            placeholder="Depósito, sector, estante..."
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Observaciones</label>
          <textarea
            name="observaciones"
            value={form.observaciones}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg"
            rows="3"
          ></textarea>
        </div>

        <button
          disabled={loading}
          className="w-full py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
        >
          {loading ? "Guardando..." : "Crear Insumo"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/inventario")}
          className="w-full py-2 mt-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50"
        >
          Volver
        </button>
      </form>
    </div>
  );
}

