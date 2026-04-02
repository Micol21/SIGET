import { Router } from "express";
import { requireAuth, requireRole } from "../middlewares/auth.middleware.js";
import {
  postComprobante,
  getComprobante,
  getComprobantes,
} from "../controllers/comprobante.controller.js";

const router = Router();

// Listado y detalle
router.get("/", requireAuth, getComprobantes);
router.get("/:id", requireAuth, getComprobante);

// Crear comprobante (p.ej. al confirmar una entrega)
router.post("/", requireAuth, requireRole("ADMIN", "TECNICO"), postComprobante);

export default router;
