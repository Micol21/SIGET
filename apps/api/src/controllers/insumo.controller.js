import {
  createInsumo,
  getInsumoById,
  listInsumos,
  updateInsumo,
  deleteInsumo,
  adjustStock,
} from "../functions/insumo.functions.js";

/** Wrapper de errores */
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

export const postInsumo = asyncHandler(async (req, res) => {
  const created = await createInsumo(req.body);
  res.status(201).json({ ok: true, data: created });
});

export const getInsumo = asyncHandler(async (req, res) => {
  const data = await getInsumoById(req.params.id);
  res.json({ ok: true, data });
});

export const getInsumos = asyncHandler(async (req, res) => {
  const { tipo, estado, texto, page, limit } = req.query;
  const result = await listInsumos(
    { tipo, estado, texto },
    { page: Number(page) || 1, limit: Number(limit) || 20 }
  );
  res.json({ ok: true, ...result });
});

export const putInsumo = asyncHandler(async (req, res) => {
  const updated = await updateInsumo(req.params.id, req.body);
  res.json({ ok: true, data: updated });
});

export const delInsumo = asyncHandler(async (req, res) => {
  const result = await deleteInsumo(req.params.id);
  res.json({ ok: true, ...result });
});

/** Ajuste de stock: body  */
export const patchStock = asyncHandler(async (req, res) => {
  const { delta } = req.body;
  const updated = await adjustStock(req.params.id, Number(delta));
  res.json({ ok: true, data: updated });
});
