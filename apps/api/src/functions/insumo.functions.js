import Insumo from "../models/insumo.model.js";

/** Crear un insumo */
export async function createInsumo(data) {
  const created = await Insumo.create(data);
  return created;
}

/** Obtener un insumo por ID */
export async function getInsumoById(id) {
  const found = await Insumo.findById(id);
  if (!found) throw new Error("Insumo no encontrado");
  return found;
}

/**
 * Listar insumos con filtros básicos y paginación
 * filters: { tipo, estado, texto }
 * opts: { page, limit }
 */
export async function listInsumos(filters = {}, opts = {}) {
  const { tipo, estado, texto } = filters;
  const page = Math.max(1, Number(opts.page) || 1);
  const limit = Math.max(1, Math.min(Number(opts.limit) || 20, 100));
  const skip = (page - 1) * limit;

  const q = {};
  if (tipo) q.tipo = tipo;
  if (estado) q.estado = estado;
  if (texto) {
    const rx = new RegExp(texto, "i");
    q.$or = [
      { marca: rx },
      { modelo: rx },
      { codigo: rx },
      { ubicacion: rx },
      { observaciones: rx },
    ];
  }

  const [data, total] = await Promise.all([
    Insumo.find(q).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Insumo.countDocuments(q),
  ]);

  return {
    data,
    page,
    limit,
    total,
    pages: Math.ceil(total / limit),
  };
}

/** Actualizar un insumo (con validaciones) */
export async function updateInsumo(id, changes) {
  const updated = await Insumo.findByIdAndUpdate(id, changes, {
    new: true,
    runValidators: true,
  });
  if (!updated) throw new Error("Insumo no encontrado");
  return updated;
}

/** Eliminar un insumo */
export async function deleteInsumo(id) {
  const deleted = await Insumo.findByIdAndDelete(id);
  if (!deleted) throw new Error("Insumo no encontrado");
  return { deleted: true, id: deleted.id };
}

/**
 * Ajustar stock (+/-)
 * Aseguramos que no quede por debajo de 0
 */
export async function adjustStock(id, delta = 0) {
  const doc = await Insumo.findById(id);
  if (!doc) throw new Error("Insumo no encontrado");
  const nuevo = Math.max(0, (doc.stock || 0) + Number(delta || 0));
  doc.stock = nuevo;
  await doc.save();
  return doc;
}
