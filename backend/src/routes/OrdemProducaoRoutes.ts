import { Router } from "express";
import { OrdemProducaoController } from "../controllers/OrdemProducaoController";

const router = Router();

const ordemController = new OrdemProducaoController();

router.get("/", (req, res) => ordemController.listar(req, res));

router.get("/:id", (req, res) => ordemController.buscarPorId(req, res));

router.post("/", (req, res) => ordemController.criar(req, res));

router.put("/:id", (req, res) => ordemController.atualizar(req, res));

router.delete("/:id", (req, res) => ordemController.deletar(req, res));

export default router;