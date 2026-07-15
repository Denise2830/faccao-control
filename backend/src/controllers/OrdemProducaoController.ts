import { Request, Response } from "express";
import { OrdemProducaoService } from "../services/OrdemProducaoService";

export class OrdemProducaoController {

    private ordemService = new OrdemProducaoService();


    async criar(req: Request, res: Response): Promise<void> {
        try {
            const ordem = await this.ordemService.criar(req.body);

            res.status(201).json(ordem);

        } catch (error) {
            console.error(error);

            res.status(500).json({
                mensagem: "Erro ao cadastrar ordem de produção."
            });
        }
    }


    async listar(req: Request, res: Response): Promise<void> {
        try {
            const ordens = await this.ordemService.listar();

            res.status(200).json(ordens);

        } catch (error) {
            console.error(error);

            res.status(500).json({
                mensagem: "Erro ao listar ordens de produção."
            });
        }
    }


    async buscarPorId(req: Request, res: Response): Promise<void> {
        try {
            const id = Number(req.params.id);

            const ordem = await this.ordemService.buscarPorId(id);

            if (!ordem) {
                res.status(404).json({
                    mensagem: "Ordem de produção não encontrada."
                });
                return;
            }

            res.status(200).json(ordem);

        } catch (error) {
            console.error(error);

            res.status(500).json({
                mensagem: "Erro ao buscar ordem de produção."
            });
        }
    }


    async atualizar(req: Request, res: Response): Promise<void> {
        try {
            const id = Number(req.params.id);

            const ordem = await this.ordemService.atualizar(id, req.body);

            if (!ordem) {
                res.status(404).json({
                    mensagem: "Ordem de produção não encontrada."
                });
                return;
            }

            res.status(200).json(ordem);

        } catch (error) {
            console.error(error);

            res.status(500).json({
                mensagem: "Erro ao atualizar ordem de produção."
            });
        }
    }


    async deletar(req: Request, res: Response): Promise<void> {
        try {
            const id = Number(req.params.id);

            const ordem = await this.ordemService.deletar(id);

            if (!ordem) {
                res.status(404).json({
                    mensagem: "Ordem de produção não encontrada."
                });
                return;
            }

            res.status(200).json(ordem);

        } catch (error) {
            console.error(error);

            res.status(500).json({
                mensagem: "Erro ao deletar ordem de produção."
            });
        }
    }
}