import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [pass, setPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, pass }),
      });

      const data = await res.json();
      console.log("DATA LOGIN ===> ", data);
      if (!res.ok) throw new Error(data?.error || "Error de login");

      localStorage.setItem("siget_token", data.token);
      localStorage.setItem("siget_user_id", data.user.id);
      localStorage.setItem("siget_user_role", data.user.rol);


      
      navigate("/dashboard");

    } catch (err) {
      setMsg(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="bg-white shadow rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-6 text-center">Iniciar sesión</h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Usuario</label>
            <input
              className="w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ingrese usuario"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Contraseña</label>
            <input
              type="password"
              className="w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="Ingrese contraseña"
            />
          </div>

          <button
            disabled={loading}
            className="w-full rounded-lg bg-indigo-600 text-white py-2 font-medium hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? "Ingresando..." : "Ingresar"}
          </button>
        </form>

        {msg && (
          <p className="mt-3 text-center text-sm text-red-600">{msg}</p>
        )}

                <p className="mt-4 text-sm text-center">
            ¿No tenés cuenta?{" "}
            <a href="/register" className="text-indigo-600 hover:underline">
                Registrate
            </a>
            </p>

      </div>
    </div>
  );
}
