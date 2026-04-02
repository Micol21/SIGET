import { Router } from "express";
import { requireAuth, requireRole } from "../middlewares/auth.middleware.js";
import {
  postDevolucion,
  getDevoluciones,
  getDevolucion,
  patchRevision,
  patchAStock,
  patchRechazar,
} from "../controllers/devolucion.controller.js";

const router = Router();

// listados y detalle
router.get("/", requireAuth, getDevoluciones);
router.get("/:id", requireAuth, getDevolucion);

// crear (RECIBIDA)
router.post("/", requireAuth, requireRole("ADMIN", "TECNICO"), postDevolucion);

// EN_REVISION (solo ADMIN)
router.patch("/:id/revision", requireAuth, requireRole("ADMIN"), patchRevision);

// sumar stock y marcar A_STOCK (solo ADMIN)
router.patch("/:id/a-stock", requireAuth, requireRole("ADMIN"), patchAStock);

// RECHAZADA (solo ADMIN)
router.patch("/:id/rechazar", requireAuth, requireRole("ADMIN"), patchRechazar);

export default router;
