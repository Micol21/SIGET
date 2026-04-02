import { Router } from "express";
import { postRegister, postLogin, getMe } from "../controllers/auth.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";

const router = Router();

// Registro y login
router.post("/register", postRegister);
router.post("/login", postLogin);

// Quién soy (requiere token)
router.get("/me", requireAuth, getMe);

export default router;
