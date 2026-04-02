import { useEffect, useState } from "react";

export default function RegistrarEntregaPage() {
  const [tecnicos, setTecnicos] = useState([]);
  const [insumos, setInsumos] = useState([]);

  const [tecnicoSeleccionado, setTecnicoSeleccionado] = useState("");
  const [items, setItems] = useState([{ insumo: "", cantidad: 1 }]);

  const token = localStorage.getItem("siget_token");

  // Mensajes UI
  const [mensajeOk, setMensajeOk] = useState("");
  const [mensajeError, setMensajeError] = useState("");

  // =============================
  // CARGAR TÉCNICOS E INSUMOS
  // =============================
  useEffect(() => {
    async function cargarDatos() {
      try {
        const resTec = await fetch("http://localhost:4000/api/tecnicos", {
          headers: { Authorization: "Bearer " + token },
        });
        const dataTec = await resTec.json();
        console.log("TÉCNICOS DEL BACKEND ===> ", dataTec.items);

        const resIns = await fetch("http://localhost:4000/api/insumos", {
          headers: { Authorization: "Bearer " + token },
        });
        const dataIns = await resIns.json();
        console.log("INSUMOS DEL BACKEND ===> ", dataIns.data);

        setTecnicos(dataTec.items || []);
        setInsumos(dataIns.data || []);
      } catch (err) {
        console.error("Error cargando datos:", err);
        setMensajeError("Ocurrió un error al cargar los datos.");
      }
    }

    cargarDatos();
  }, [token]);

  // =============================
  // AGREGAR ÍTEM
  // =============================
  function agregarItem() {
    setItems([...items, { insumo: "", cantidad: 1 }]);
  }

  // =============================
  // ENVIAR AL BACKEND
  // =============================
  async function registrarEntrega() {
    try {
      const usuarioId = localStorage.getItem("siget_user_id");

      // limpio mensajes previos
      setMensajeOk("");
      setMensajeError("");

      // VALIDACIÓN PREVIA
      if (!tecnicoSeleccionado) {
        setMensajeError("Debe seleccionar un técnico.");
        return;
      }

      // Verificar que TODOS los items tengan insumo y cantidad válida
      for (const it of items) {
        if (!it.insumo || it.insumo.trim() === "") {
          setMensajeError("Debe seleccionar un insumo en todos los ítems.");
          return;
        }
        if (!it.cantidad || it.cantidad < 1) {
          setMensajeError("La cantidad de cada ítem debe ser mayor a 0.");
          return;
        }
      }

      const payload = {
        usuario: usuarioId,
        tecnico: tecnicoSeleccionado,
        items: items,
      };

      console.log("PAYLOAD A ENVIAR ===> ", payload);

      const res = await fetch("http://localhost:4000/api/entregas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        setMensajeError(data.message || "Error en el servidor al registrar la entrega.");
        return;
      }

      // ÉXITO
      setMensajeOk("La entrega se registró correctamente.");
      setMensajeError("");

      
      setTecnicoSeleccionado("");
      setItems([{ insumo: "", cantidad: 1 }]);
    } catch (err) {
      console.error(err);
      setMensajeError("Error registrando la entrega en el servidor.");
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Registrar Entrega</h1>

      {/* MENSAJES */}
      {mensajeOk && (
        <div className="mb-4 flex items-start gap-3 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 shadow-sm">
          <span className="mt-0.5 text-lg">✔</span>
          <div className="flex-1">
            <p className="font-semibold">Entrega registrada</p>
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

      {mensajeError && (
        <div className="mb-4 flex items-start gap-3 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900 shadow-sm">
          <span className="mt-0.5 text-lg">⚠</span>
          <div className="flex-1">
            <p className="font-semibold">No se pudo registrar la entrega</p>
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

      {/* TÉCNICO */}
      <label className="block mb-2 font-semibold">Técnico</label>
      <select
        className="border p-2 rounded w-96"
        value={tecnicoSeleccionado}
        onChange={(e) => setTecnicoSeleccionado(e.target.value)}
      >
        <option value="">Seleccione un técnico...</option>
        {tecnicos.map((t) => (
          <option key={t.id} value={t.id}>
            {t.nombre} (Legajo {t.legajo})
          </option>
        ))}
      </select>

      {/* ITEMS */}
      <h2 className="mt-6 mb-2 font-semibold">Insumos:</h2>

      {items.map((item, index) => (
        <div key={index} className="flex gap-4 mb-3">
          <select
            className="border p-2 rounded w-80"
            value={item.insumo}
            onChange={(e) => {
              const updated = [...items];
              updated[index].insumo = e.target.value;
              setItems(updated);
            }}
          >
            <option value="">Seleccione insumo...</option>
            {insumos.map((i) => (
              <option key={i.id} value={i.id}>
                {i.codigo} - {i.modelo}
              </option>
            ))}
          </select>

          <input
            type="number"
            className="border p-2 rounded w-20"
            value={item.cantidad}
            min="1"
            onChange={(e) => {
              const updated = [...items];
              updated[index].cantidad = Number(e.target.value);
              setItems(updated);
            }}
          />
        </div>
      ))}

      <button className="text-purple-600 mb-4" onClick={agregarItem}>
        + Agregar otro insumo
      </button>

      <br />

      <button
        className="bg-purple-600 text-white px-4 py-2 rounded"
        onClick={registrarEntrega}
      >
        Crear Entrega
      </button>
    </div>
  );
}
