import { Router } from "express";
import { CostureiraController } from "../controllers/CostureiraController";

const router = Router();

const controller = new CostureiraController();

router.post("/", controller.criar.bind(controller));

router.get("/", controller.listar.bind(controller));

router.get("/:id", controller.buscarPorId.bind(controller));

router.put("/:id", controller.atualizar.bind(controller));

router.delete("/:id", controller.deletar.bind(controller));


export default router;