
import { createTecnico, getTecnicoById, listTecnicos } from "../functions/tecnico.functions.js";

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

export const postTecnico = asyncHandler(async (req, res) => {
  const created = await createTecnico(req.body);
  res.status(201).json({ ok: true, data: created });
});

export const getTecnico = asyncHandler(async (req, res) => {
  const data = await getTecnicoById(req.params.id);
  res.json({ ok: true, data });
});

export const getTecnicos = asyncHandler(async (req, res) => {
  const { activo, texto, page, limit } = req.query;
  const result = await listTecnicos({ activo, texto }, { page, limit });
  res.json({ ok: true, ...result });
});
