import User from "../models/user.model.js";

export async function createUser(data) {
  // mínima validación de campos obligatorios
  const { username, nombre, passHash } = data || {};
  if (!username || !nombre || !passHash) {
    throw new Error("username, nombre y passHash son obligatorios");
  }
  // create corre validaciones del schema (unique, enum, etc.)
  const created = await User.create(data);
  return created;
}

export async function getUserById(id) {
  const doc = await User.findById(id);
  if (!doc) throw new Error("Usuario no encontrado");
  return doc;
}

export async function listUsers(filters = {}, opts = {}) {
  const { rol, activo, texto } = filters;
  const page = Math.max(1, Number(opts.page) || 1);
  const limit = Math.max(1, Math.min(Number(opts.limit) || 20, 100));
  const skip = (page - 1) * limit;

  const q = {};
  if (rol) q.rol = rol;
  if (typeof activo !== "undefined") q.activo = activo === "true" || activo === true;
  if (texto) {
    const rx = new RegExp(texto, "i");
    q.$or = [{ username: rx }, { nombre: rx }, { email: rx }];
  }

  const [items, total] = await Promise.all([
    User.find(q).sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments(q),
  ]);

  return { items, page, limit, total, pages: Math.ceil(total / limit) };
}

export async function updateUserRole(id, rol) {
  const validRoles = ["ADMIN", "TECNICO", "USUARIO"];

  if (!validRoles.includes(rol)) {
    throw new Error("Rol inválido");
  }

  const user = await User.findByIdAndUpdate(
    id,
    { rol },
    { new: true }
  ).select("-passHash");

  if (!user) {
    throw new Error("Usuario no encontrado");
  }

  return user;
}
