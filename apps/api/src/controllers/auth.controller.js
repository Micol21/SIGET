
import { registerUser, loginUser } from "../functions/auth.functions.js";

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

export const postRegister = asyncHandler(async (req, res) => {
  // Body esperado: { username, nombre, email?, pass, rol? }
  const user = await registerUser(req.body);
  res.status(201).json({ ok: true, data: user });
});

export const postLogin = asyncHandler(async (req, res) => {
  // Body esperado: { username, pass }
  const { user, token } = await loginUser(req.body);
  res.json({ ok: true, token, user });
});

// Ejemplo de endpoint para leer "quién soy" con el token
export const getMe = asyncHandler(async (req, res) => {
  res.json({ ok: true, me: req.user });
});
