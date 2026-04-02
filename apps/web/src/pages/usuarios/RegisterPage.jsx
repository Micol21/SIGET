import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SuccessModal from "../../components/SuccessModal.jsx";

export default function RegisterPage() {
  const [nombre, setNombre] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const navigate = useNavigate();

  async function handleRegister(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, username, email, pass }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Error al crear usuario");

      // Abre el modal de éxito
      setModalOpen(true);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* --- MODAL DE ÉXITO --- */}
      <SuccessModal
        open={modalOpen}
        title="Registro exitoso"
        message="Ya podés iniciar sesión."
        onClose={() => navigate("/")}
      />

      {/* --- FORMULARIO --- */}
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="bg-white p-8 rounded-2xl shadow max-w-md w-full">
          <h2 className="text-xl font-semibold mb-6 text-center">
            Crear cuenta
          </h2>

          <form onSubmit={handleRegister} className="space-y-4">
            <input
              placeholder="Nombre"
              className="w-full border rounded-lg px-3 py-2"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />

            <input
              placeholder="Usuario"
              className="w-full border rounded-lg px-3 py-2"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              placeholder="Email (opcional)"
              className="w-full border rounded-lg px-3 py-2"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Contraseña"
              className="w-full border rounded-lg px-3 py-2"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
            />

            <button
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
            >
              {loading ? "Creando usuario..." : "Crear cuenta"}
            </button>
          </form>

          <p className="text-center mt-4 text-sm">
            ¿Ya tenés cuenta?{" "}
            <a href="/" className="text-indigo-600 hover:underline">
              Iniciar sesión
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
