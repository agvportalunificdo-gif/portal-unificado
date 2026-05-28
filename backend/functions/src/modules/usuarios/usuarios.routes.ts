import { Router } from "express";
import { UsuariosController } from "./usuarios.controller";

const router = Router();

router.get("/", UsuariosController.listar);

router.post("/", UsuariosController.criar);

router.put("/:id", UsuariosController.atualizar);

router.delete("/:id", UsuariosController.remover);

export default router;