import Tecnico from "../models/tecnico.model.js";

export async function createTecnico(data) {
  const { legajo, nombre } = data || {};
  if (!legajo || !nombre) {
    throw new Error("legajo y nombre son obligatorios");
  }
  const created = await Tecnico.create(data);
  return created;
}

export async function getTecnicoById(id) {
  const doc = await Tecnico.findById(id);
  if (!doc) throw new Error("Técnico no encontrado");
  return doc;
}

export async function listTecnicos(filters = {}, opts = {}) {
  const { activo, texto } = filters;
  const page = Math.max(1, Number(opts.page) || 1);
  const limit = Math.max(1, Math.min(Number(opts.limit) || 20, 100));
  const skip = (page - 1) * limit;

  const q = {};
  if (typeof activo !== "undefined") q.activo = activo === "true" || activo === true;
  if (texto) {
    const rx = new RegExp(texto, "i");
    q.$or = [{ legajo: rx }, { nombre: rx }];
  }

  const [items, total] = await Promise.all([
    Tecnico.find(q).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Tecnico.countDocuments(q),
  ]);

  return { items, page, limit, total, pages: Math.ceil(total / limit) };
}
