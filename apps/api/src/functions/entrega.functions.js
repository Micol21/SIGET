import mongoose from "mongoose";
import Entrega from "../models/entrega.model.js";
import Insumo from "../models/insumo.model.js";
import User from "../models/user.model.js";
import Tecnico from "../models/tecnico.model.js";

/** Helpers */
function assertObjectId(id, msg = "ID inválido") {
  if (!mongoose.isValidObjectId(id)) throw new Error(msg);
}

async function ensureRefsExist({ usuario, tecnico, items }) {
  // Usuario y técnico deben existir
  const [u, t] = await Promise.all([
    User.findById(usuario).select("_id"),
    Tecnico.findById(tecnico).select("_id"),
  ]);
  if (!u) throw new Error("Usuario no encontrado");
  if (!t) throw new Error("Técnico no encontrado");

  // Todos los insumos deben existir
  const insumoIds = items.map((it) => it.insumo);
  const count = await Insumo.countDocuments({ _id: { $in: insumoIds } });
  if (count !== insumoIds.length) throw new Error("Algún insumo no existe");
}

/** Crear entrega (estado: NUEVA). Valida refs e items. */
export async function createEntrega(payload) {
  const { usuario, tecnico, items } = payload || {};
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("La entrega debe contener al menos un ítem");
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

  const entrega = await Entrega.create({
    fecha: new Date(),
    usuario,
    tecnico,
    items,
    estado: "NUEVA",
    nota: payload?.nota ?? "",
  });

  return await Entrega.findById(entrega._id)
    .populate("usuario", "username nombre")
    .populate("tecnico", "legajo nombre")
    .populate("items.insumo", "codigo tipo modelo");
}

/** Confirmar : descuenta stock y marca estado ENTREGADA */
export async function confirmarEntrega(entregaId) {
  assertObjectId(entregaId, "ID de entrega inválido");

  // Buscar la entrega
  const entrega = await Entrega.findById(entregaId);
  if (!entrega) throw new Error("Entrega no encontrada");
  if (entrega.estado === "ANULADA") throw new Error("Esta entrega se encuentra ANULADA. Elija una entrega registrada.");
  if (entrega.estado === "ENTREGADA") throw new Error("Esta entrega ya se ha ENTREGADO.");

  // Descontar stock de cada ítem
  for (const it of entrega.items) {
    const { insumo, cantidad } = it;

    const upd = await Insumo.updateOne(
      { _id: insumo, stock: { $gte: cantidad } },   // garantiza stock suficiente
      { $inc: { stock: -cantidad } }
    );

    if (upd.modifiedCount === 0) {
      throw new Error("Stock insuficiente para uno o más insumos");
    }
  }

  // Cambiar estado
  entrega.estado = "ENTREGADA";
  await entrega.save();

  // Devolver la entrega populada
  const resultDoc = await Entrega.findById(entrega._id)
    .populate("usuario", "username nombre")
    .populate("tecnico", "legajo nombre")
    .populate("items.insumo", "codigo tipo modelo");

  return resultDoc;
}


/** Anular (no descuenta stock, corrobora que sea entrega nueva).  */
export async function anularEntrega(entregaId) {
  assertObjectId(entregaId, "ID de entrega inválido");

  const entrega = await Entrega.findById(entregaId)
    .populate("usuario", "username nombre")
    .populate("tecnico", "legajo nombre")
    .populate("items.insumo", "codigo tipo modelo");

  if (!entrega) {
    throw new Error("Entrega no encontrada.");
  }

  if (entrega.estado === "ANULADA") {
    throw new Error("Esta entrega ya se encuentra ANULADA.");
  }

  if (entrega.estado === "ENTREGADA") {
    throw new Error("Esta entrega ya fue ENTREGADA y no puede ser anulada.");
  }

  // Si llegó hasta acá, está en estado NUEVA se puede anular.
  entrega.estado = "ANULADA";
  await entrega.save();

  return entrega;   
}


/** Obtener por ID (populate para respuesta legible) */
export async function getEntregaById(id) {
  assertObjectId(id, "ID de entrega inválido");
  const doc = await Entrega.findById(id)
    .populate("usuario", "username nombre")
    .populate("tecnico", "legajo nombre")
    .populate("items.insumo", "codigo tipo modelo");
  if (!doc) throw new Error("Entrega no encontrada");
  return doc;
}

/** Listado con filtros y paginado */
export async function listEntregas(filters = {}, opts = {}) {
  const { usuario, tecnico, estado } = filters;
  const page = Math.max(1, Number(opts.page) || 1);
  const limit = Math.max(1, Math.min(Number(opts.limit) || 20, 100));
  const skip = (page - 1) * limit;

  const q = {};
  if (usuario) { assertObjectId(usuario, "ID de usuario inválido"); q.usuario = usuario; }
  if (tecnico) { assertObjectId(tecnico, "ID de técnico inválido"); q.tecnico = tecnico; }
  if (estado) q.estado = estado;

  const [items, total] = await Promise.all([
    Entrega.find(q)
      .sort({ fecha: -1 })
      .skip(skip)
      .limit(limit)
      .populate("usuario", "username nombre")
      .populate("tecnico", "legajo nombre")
      .populate("items.insumo", "codigo tipo modelo"),
    Entrega.countDocuments(q),
  ]);

  return {
    items,
    page,
    limit,
    total,
    pages: Math.ceil(total / limit),
  };
}
