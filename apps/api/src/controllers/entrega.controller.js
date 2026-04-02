import {
  createEntrega,
  confirmarEntrega,
  anularEntrega,
  getEntregaById,
  listEntregas,
} from "../functions/entrega.functions.js";

/** Wrapper de errores */
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// POST /api/entregas/registra entrega
export const postEntrega = asyncHandler(async (req, res) => {
  const created = await createEntrega(req.body);
  res.status(201).json({ ok: true, data: created });
});

// GET /api/entregas/:id/detalle de una entrega cocreta
export const getEntrega = asyncHandler(async (req, res) => {
  const data = await getEntregaById(req.params.id);
  res.json({ ok: true, data });
});

// GET /api/entregas
export const getEntregas = asyncHandler(async (req, res) => {
  const { usuario, tecnico, estado, page, limit } = req.query;
  const result = await listEntregas(
    { usuario, tecnico, estado },
    { page, limit }
  );
  res.json({ ok: true, ...result });
});

// PATCH /api/entregas/:id/confirmar entrega
export const patchConfirmar = asyncHandler(async (req, res) => {
  console.log("patchConfirmar params:", req.params);
  const updated = await confirmarEntrega(req.params.id);
  res.json({ ok: true, data: updated });
});

// PATCH /api/entregas/:id/anular entrega
export const patchAnular = asyncHandler(async (req, res) => {
  const updated = await anularEntrega(req.params.id);
  res.json({ ok: true, data: updated });
});
