import { Router } from "express";
import { requireAuth, requireRole } from "../middlewares/auth.middleware.js";
import {
  getEntregas,
  getEntrega,
  postEntrega,
  patchConfirmar,
  patchAnular,
} from "../controllers/entrega.controller.js";

const router = Router();

// listados y detalle
//router.get("/", requireAuth, getEntregas);
//router.get("/:id", requireAuth, getEntrega);

router.get("/", getEntregas);
router.get("/:id", getEntrega);

// crear NUEVA (ADMIN o TECNICO)
//router.post("/", requireAuth, requireRole("ADMIN", "TECNICO"), postEntrega);

router.post("/", postEntrega);

// confirmar (descuenta stock) -> ADMIN o TECNICO
//router.patch("/:id/confirmar", requireAuth, requireRole("ADMIN", "TECNICO"), patchConfirmar);
router.patch("/:id/confirmar", patchConfirmar);

// anular -> solo ADMIN
//router.patch("/:id/anular", requireAuth, requireRole("ADMIN"), patchAnular);
router.patch("/:id/anular", patchAnular);



export default router;
