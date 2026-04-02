import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/user.model.js";

const { JWT_SECRET, JWT_EXPIRES } = process.env;

export async function registerUser({ username, nombre, email, pass, rol = "USUARIO" }) {
  // validaciones mínimas
  if (!username || !pass || !nombre) throw new Error("username, nombre y pass son obligatorios");

  // evitar duplicados por username
  const exists = await User.findOne({ username });
  if (exists) throw new Error("El username ya está en uso");

  // hashear
  const passHash = await bcrypt.hash(pass, 10);

  const user = await User.create({
    username,
    nombre,
    email,
    passHash,
    rol,
    activo: true,
  });

  return user.toJSON(); 
}




export async function loginUser({ username, pass }) {
  if (!username || !pass) throw new Error("username y pass son obligatorios");

  // Como passHash tiene select:false en el schema, lo pedimos explícito
  const user = await User.findOne({ username }).select("+passHash");
  if (!user) throw new Error("Credenciales inválidas");

  if (!user.activo) throw new Error("Usuario inactivo");

  const ok = await bcrypt.compare(pass, user.passHash);
  if (!ok) throw new Error("Credenciales inválidas");

  const payload = { sub: user.id, username: user.username, rol: user.rol };
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES || "1d" });

  // devolvemos user limpio (sin passHash) y token
  const plain = user.toJSON();
  return { user: plain, token };
}
