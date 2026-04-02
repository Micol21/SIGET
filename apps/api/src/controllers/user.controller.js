import { createUser, getUserById, listUsers,updateUserRole } from "../functions/user.functions.js";

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

export const postUser = asyncHandler(async (req, res) => {
  const created = await createUser(req.body);
  res.status(201).json({ ok: true, data: created });
});

export const getUser = asyncHandler(async (req, res) => {
  const data = await getUserById(req.params.id);
  res.json({ ok: true, data });
});

export const getUsers = asyncHandler(async (req, res) => {
  const { rol, activo, texto, page, limit } = req.query;
  const result = await listUsers({ rol, activo, texto }, { page, limit });
  res.json({ ok: true, ...result });
});

export const patchUserRole = asyncHandler(async(req, res) =>{
  try {
    const { id } = req.params;
    const { rol } = req.body;

    const user = await updateUserRole(id, rol);
    res.json({ message: "Rol actualizado", user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

