import jwt from "jsonwebtoken";
const { JWT_SECRET } = process.env;

/** Verificar  token */
export function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const [, token] = header.split(" ");
    if (!token) return res.status(401).json({ ok: false, error: "Token faltante" });

    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload; // { sub, username, rol, iat, exp }
    next();
  } catch (err) {
    return res.status(401).json({ ok: false, error: "Token inválido o expirado" });
  }
}

/* Chequear roles (autorización) */
export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ ok: false, error: "No autenticado" });
    if (!roles.includes(req.user.rol)) {
      return res.status(403).json({ ok: false, error: "Sin permisos" });
    }
    next();
  };
}
