import mongoose from "mongoose";
import Devolucion from "../models/devolucion.model.js";
import Insumo from "../models/insumo.model.js";
import User from "../models/user.model.js";
import Tecnico from "../models/tecnico.model.js";

/** Helpers */
function assertObjectId(id, msg = "ID inválido") {
  if (!mongoose.isValidObjectId(id)) throw new Error(msg);
}

async function ensureRefsExist({ usuario, tecnico, items }) {
  const [u, t] = await Promise.all([
    User.findById(usuario).select("_id"),
    Tecnico.findById(tecnico).select("_id"),
  ]);
  if (!u) throw new Error("Usuario no encontrado");
  if (!t) throw new Error("Técnico no encontrado");

  const insumoIds = items.map((it) => it.insumo);
  const count = await Insumo.countDocuments({ _id: { $in: insumoIds } });
  if (count !== insumoIds.length) throw new Error("Algún insumo no existe");
}

/** Crear devolución (estado inicial: RECIBIDA) */
export async function createDevolucion(payload) {
  const { usuario, tecnico, items } = payload || {};

  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("La devolución debe contener al menos un ítem");
  }
  assertObjectId(usuario, "ID de usuario inválido");
  assertObjectId(tecnico, "ID de técnico inválido");
  items.forEach((it, idx) => {
    assertObjectId(it.insumo, `ID de insumo inválido en ítem ${idx}`);
    if (!Number.isFinite(it.cantidad) || it.cantidad <= 0) {
      throw new Error(`Cantidad inválida en ítem ${idx}`);
    }
  });

  await ensureRefsExist({ usuario, tecnico, items });

  const dev = await Devolucion.create({
    fecha: new Date(),
    usuario,
    tecnico,
    items,
    estado: "RECIBIDA",
    condicion: payload?.condicion ?? "",
    nota: payload?.nota ?? "",
  });

  return await Devolucion.findById(dev._id)
    .populate("usuario", "username nombre")
    .populate("tecnico", "legajo nombre")
    .populate("items.insumo", "codigo tipo modelo");
}

/** Pasar a EN_REVISION */
export async function revisarDevolucion(devolucionId) {
  assertObjectId(devolucionId, "ID de devolución inválido");
  const doc = await Devolucion.findById(devolucionId);
  if (!doc) throw new Error("Devolución no encontrada");
  if (doc.estado === "RECHAZADA" || doc.estado === "A_STOCK") {
    throw new Error("La devolución ya fue cerrada");
  }
  doc.estado = "EN_REVISION";
  await doc.save();
  return await Devolucion.findById(doc._id)
    .populate("usuario", "username nombre")
    .populate("tecnico", "legajo nombre")
    .populate("items.insumo", "codigo tipo modelo");
}

/* sumar stock de cada item */
export async function devolverAStock(devolucionId) {
  assertObjectId(devolucionId, "ID de devolución inválido");

  const session = await mongoose.startSession();
  try {
    let resultDoc;
    await session.withTransaction(async () => {
      const dev = await Devolucion.findById(devolucionId).session(session);
      if (!dev) throw new Error("Devolución no encontrada");
      if (dev.estado === "RECHAZADA") throw new Error("Devolución rechazada");
      if (dev.estado === "A_STOCK") throw new Error("Devolución ya ingresada a stock");

      // Sumar stock de cada ítem
      for (const it of dev.items) {
        const { insumo, cantidad } = it;
        await Insumo.updateOne(
          { _id: insumo },
          { $inc: { stock: Number(cantidad) } },
          { session }
        );
      }

      dev.estado = "A_STOCK";
      await dev.save({ session });

      resultDoc = await Devolucion.findById(dev._id)
        .populate("usuario", "username nombre")
        .populate("tecnico", "legajo nombre")
        .populate("items.insumo", "codigo tipo modelo")
        .session(session);
    });

    return resultDoc;
  } finally {
    session.endSession();
  }
}

/** RECHAZAR (no mueve stock) */
export async function rechazarDevolucion(devolucionId) {
  assertObjectId(devolucionId, "ID de devolución inválido");
  const updated = await Devolucion.findByIdAndUpdate(
    devolucionId,
    { estado: "RECHAZADA" },
    { new: true }
  )
    .populate("usuario", "username nombre")
    .populate("tecnico", "legajo nombre")
    .populate("items.insumo", "codigo tipo modelo");

  if (!updated) throw new Error("Devolución no encontrada");
  return updated;
}

/** Obtener por ID */
export async function getDevolucionById(id) {
  assertObjectId(id, "ID de devolución inválido");
  const doc = await Devolucion.findById(id)
    .populate("usuario", "username nombre")
    .populate("tecnico", "legajo nombre")
    .populate("items.insumo", "codigo tipo modelo");
  if (!doc) throw new Error("Devolución no encontrada");
  return doc;
}

/** Listado con filtros y paginado */
export async function listDevoluciones(filters = {}, opts = {}) {
  const { usuario, tecnico, estado } = filters;
  const page = Math.max(1, Number(opts.page) || 1);
  const limit = Math.max(1, Math.min(Number(opts.limit) || 20, 100));
  const skip = (page - 1) * limit;

  const q = {};
  if (usuario) { assertObjectId(usuario, "ID de usuario inválido"); q.usuario = usuario; }
  if (tecnico) { assertObjectId(tecnico, "ID de técnico inválido"); q.tecnico = tecnico; }
  if (estado) q.estado = estado;

  const [items, total] = await Promise.all([
    Devolucion.find(q)
      .sort({ fecha: -1 })
      .skip(skip)
      .limit(limit)
      .populate("usuario", "username nombre")
      .populate("tecnico", "legajo nombre")
      .populate("items.insumo", "codigo tipo modelo"),
    Devolucion.countDocuments(q),
  ]);

  return {
    items,
    page,
    limit,
    total,
    pages: Math.ceil(total / limit),
  };
}
