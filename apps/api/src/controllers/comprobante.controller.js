
import {
  createComprobante,
  getComprobanteById,
  listComprobantes,
} from "../functions/comprobante.functions.js";

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// POST /api/comprobantes
export const postComprobante = asyncHandler(async (req, res) => {
  const created = await createComprobante(req.body);
  res.status(201).json({ ok: true, data: created });
});

// GET /api/comprobantes/:id
export const getComprobante = asyncHandler(async (req, res) => {
  const data = await getComprobanteById(req.params.id);
  res.json({ ok: true, data });
});

// GET /api/comprobantes
export const getComprobantes = asyncHandler(async (req, res) => {
  const { tipo, entrega, devolucion, fechaDesde, fechaHasta, page, limit } = req.query;
  const result = await listComprobantes(
    { tipo, entrega, devolucion, fechaDesde, fechaHasta },
    { page, limit }
  );
  res.json({ ok: true, ...result });
});
