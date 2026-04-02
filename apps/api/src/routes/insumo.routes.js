import { Router } from "express";
import { requireAuth, requireRole } from "../middlewares/auth.middleware.js";
import {
  getInsumos,
  getInsumo,
  postInsumo,
  putInsumo,
  delInsumo,
  patchStock,
} from "../controllers/insumo.controller.js";

const router = Router();

//router.get("/", requireAuth, getInsumos);
//router.get("/:id", requireAuth, getInsumo);

router.get("/", getInsumos);
router.get("/:id", getInsumo);

// solo los ADMIN pueden crear, editar o borrar
//router.post("/", requireAuth, requireRole("ADMIN"), postInsumo);
//router.put("/:id", requireAuth, requireRole("ADMIN"), putInsumo);
//router.delete("/:id", requireAuth, requireRole("ADMIN"), delInsumo);

router.put("/:id", putInsumo);
router.post("/", postInsumo);
router.delete("/:id",delInsumo);
// modificar stock puede ser ADMIN o TECNICO
router.patch("/:id/stock",
  requireAuth,
  requireRole("ADMIN", "TECNICO"),
  patchStock
);

export default router;
