import { Router } from "express";
import { PagamentoController } from "../controllers/PagamentoController";

const router = Router();
const pagamentoController = new PagamentoController();

router.get("/", (req, res) => pagamentoController.listar(req, res));
router.get("/:id", (req, res) => pagamentoController.buscarPorId(req, res));
router.post("/", (req, res) => pagamentoController.criar(req, res));
router.put("/:id", (req, res) => pagamentoController.atualizar(req, res));
router.delete("/:id", (req, res) => pagamentoController.deletar(req, res));

export default router;