import { Router } from "express";
import { postTecnico, getTecnico, getTecnicos } from "../controllers/tecnico.controller.js";

const router = Router();

router.get("/", getTecnicos);
router.get("/:id", getTecnico);
router.post("/", postTecnico);

export default router;
