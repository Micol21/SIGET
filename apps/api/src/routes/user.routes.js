import { Router } from "express";
import { postUser, getUser, getUsers,patchUserRole } from "../controllers/user.controller.js";
import { requireAuth, requireRole } from "../middlewares/auth.middleware.js";


const router = Router();

router.get("/", requireAuth, requireRole("ADMIN"), getUsers); // listar usuarios
router.get("/:id", requireAuth, requireRole("ADMIN"), getUser); // trae por id
router.post("/", postUser);

router.patch("/:id/role", requireAuth, requireRole("ADMIN"), patchUserRole);
export default router;
