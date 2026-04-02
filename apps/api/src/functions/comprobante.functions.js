
import mongoose from "mongoose";
import Comprobante from "../models/comprobante.model.js";
import Entrega from "../models/entrega.model.js";
import Devolucion from "../models/devolucion.model.js";

function assertObjectId(id, msg = "ID inválido") {
  if (!mongoose.isValidObjectId(id)) throw new Error(msg);
}


export async function createComprobante(payload) {
  const { tipo, entrega, devolucion, ruta, hash } = payload || {};

  if (!tipo || !["ENTREGA", "DEVOLUCION"].includes(tipo)) {
    throw new Error("Tipo de comprobante inválido (use ENTREGA o DEVOLUCION)");
  }

  const count = (entrega ? 1 : 0) + (devolucion ? 1 : 0);
  if (count !== 1) {
    throw new Error("Debe indicar SOLO una referencia: 'entrega' o 'devolucion'.");
  }

  if (entrega) {
    assertObjectId(entrega, "ID de entrega inválido");
    const exists = await Entrega.exists({ _id: entrega });
    if (!exists) throw new Error("Entrega no encontrada");
  }

  if (devolucion) {
    assertObjectId(devolucion, "ID de devolución inválido");
    const exists = await Devolucion.exists({ _id: devolucion });
    if (!exists) throw new Error("Devolución no encontrada");
  }

  const doc = await Comprobante.create({
    tipo,
    entrega: entrega || undefined,
    devolucion: devolucion || undefined,
    ruta: ruta || "",
    hash: hash || "",
  });

  return await Comprobante.findById(doc._id)
    .populate({ path: "entrega", select: "fecha estado usuario tecnico", populate: [
      { path: "usuario", select: "username nombre" },
      { path: "tecnico", select: "legajo nombre" }
    ]})
    .populate({ path: "devolucion", select: "fecha estado usuario tecnico", populate: [
      { path: "usuario", select: "username nombre" },
      { path: "tecnico", select: "legajo nombre" }
    ]});
}

/** Obtener por ID */
export async function getComprobanteById(id) {
  assertObjectId(id, "ID de comprobante inválido");
  const doc = await Comprobante.findById(id)
    .populate({ path: "entrega", select: "fecha estado usuario tecnico", populate: [
      { path: "usuario", select: "username nombre" },
      { path: "tecnico", select: "legajo nombre" }
    ]})
    .populate({ path: "devolucion", select: "fecha estado usuario tecnico", populate: [
      { path: "usuario", select: "username nombre" },
      { path: "tecnico", select: "legajo nombre" }
    ]});
  if (!doc) throw new Error("Comprobante no encontrado");
  return doc;
}

/**
 * Listado con filtros y paginación.
 * Filtros posibles: { tipo, entrega, devolucion, fechaDesde, fechaHasta }
 */
export async function listComprobantes(filters = {}, opts = {}) {
  const { tipo, entrega, devolucion, fechaDesde, fechaHasta } = filters;
  const page = Math.max(1, Number(opts.page) || 1);
  const limit = Math.max(1, Math.min(Number(opts.limit) || 20, 100));
  const skip = (page - 1) * limit;

  const q = {};
  if (tipo) {
    if (!["ENTREGA", "DEVOLUCION"].includes(tipo)) {
      throw new Error("Filtro 'tipo' inválido");
    }
    q.tipo = tipo;
  }
  if (entrega) { assertObjectId(entrega, "ID de entrega inválido"); q.entrega = entrega; }
  if (devolucion) { assertObjectId(devolucion, "ID de devolución inválido"); q.devolucion = devolucion; }
  if (fechaDesde || fechaHasta) {
    q.fecha = {};
    if (fechaDesde) q.fecha.$gte = new Date(fechaDesde);
    if (fechaHasta) q.fecha.$lte = new Date(fechaHasta);
  }

  const [items, total] = await Promise.all([
    Comprobante.find(q)
      .sort({ fecha: -1 })
      .skip(skip)
      .limit(limit)
      .populate({ path: "entrega", select: "fecha estado usuario tecnico", populate: [
        { path: "usuario", select: "username nombre" },
        { path: "tecnico", select: "legajo nombre" }
      ]})
      .populate({ path: "devolucion", select: "fecha estado usuario tecnico", populate: [
        { path: "usuario", select: "username nombre" },
        { path: "tecnico", select: "legajo nombre" }
      ]}),
    Comprobante.countDocuments(q),
  ]);

  return {
    items,
    page,
    limit,
    total,
    pages: Math.ceil(total / limit),
  };
}
