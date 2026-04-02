import {
  createDevolucion,
  revisarDevolucion,
  devolverAStock,
  rechazarDevolucion,
  getDevolucionById,
  listDevoluciones,
} from "../functions/devolucion.functions.js";

/** Wrapper de errores */
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// POST /api/devoluciones
export const postDevolucion = asyncHandler(async (req, res) => {
  const created = await createDevolucion(req.body);
  res.status(201).json({ ok: true, data: created });
});

// GET /api/devoluciones/:id
export const getDevolucion = asyncHandler(async (req, res) => {
  const data = await getDevolucionById(req.params.id);
  res.json({ ok: true, data });
});

// GET /api/devoluciones
export const getDevoluciones = asyncHandler(async (req, res) => {
  const { usuario, tecnico, estado, page, limit } = req.query;
  const result = await listDevoluciones(
    { usuario, tecnico, estado },
    { page, limit }
  );
  res.json({ ok: true, ...result });
});

// PATCH /api/devoluciones/:id/revision
export const patchRevision = asyncHandler(async (req, res) => {
  const updated = await revisarDevolucion(req.params.id);
  res.json({ ok: true, data: updated });
});

// PATCH /api/devoluciones/:id/a-stock
export const patchAStock = asyncHandler(async (req, res) => {
  const updated = await devolverAStock(req.params.id);
  res.json({ ok: true, data: updated });
});

// PATCH /api/devoluciones/:id/rechazar
export const patchRechazar = asyncHandler(async (req, res) => {
  const updated = await rechazarDevolucion(req.params.id);
  res.json({ ok: true, data: updated });
});
