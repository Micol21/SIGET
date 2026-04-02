import { useEffect, useState } from "react";

export default function UsuariosPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const token = localStorage.getItem("siget_token");

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    try {
      setLoading(true);
      const res = await fetch("/api/users", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al cargar usuarios");

      setUsers(data.items || []);
    } catch (err) {
      setMsg(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function cambiarRol(id, rolNuevo) {
    try {
      const res = await fetch(`/api/users/${id}/role`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ rol: rolNuevo }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al cambiar rol");

      setMsg("Rol actualizado correctamente");
      fetchUsers(); 
    } catch (err) {
      setMsg(err.message);
    }
  }

  if (loading) return <p>Cargando usuarios...</p>;

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">Gestión de Usuarios</h1>

      {msg && <p className="mb-4 text-sm text-green-600">{msg}</p>}

      <div className="overflow-x-auto">
        <table className="w-full bg-white shadow rounded-xl">
          <thead className="bg-purple-600 text-white">
            <tr>
              <th className="p-3 text-left">Nombre</th>
              <th className="p-3 text-left">Usuario</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Rol</th>
              <th className="p-3 text-left">Acción</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="border-b hover:bg-slate-50">
                <td className="p-3">{u.nombre}</td>
                <td className="p-3">{u.username}</td>
                <td className="p-3">{u.email || "-"}</td>
                <td className="p-3 font-semibold">{u.rol}</td>

                <td className="p-3">
                  <select
                    className="border rounded-lg p-1"
                    defaultValue={u.rol}
                    onChange={(e) => cambiarRol(u._id, e.target.value)}
                  >
                    <option value="ADMIN">ADMIN</option>
                    <option value="TECNICO">TECNICO</option>
                    <option value="USUARIO">USUARIO</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
