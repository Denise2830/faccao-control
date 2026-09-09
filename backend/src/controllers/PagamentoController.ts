import { Request, Response } from "express";
import { PagamentoService } from "../services/PagamentoService";

export class PagamentoController {

    private pagamentoService = new PagamentoService();

    async criar(req: Request, res: Response): Promise<void> {
        try {
            const pagamento = await this.pagamentoService.criar(req.body);

            res.status(201).json(pagamento);

        } catch (error) {
            console.error(error);

            res.status(500).json({
                mensagem: "Erro ao cadastrar pagamento."
            });
        }
    }


    async listar(req: Request, res: Response): Promise<void> {
        try {
            const pagamentos = await this.pagamentoService.listar();

            res.status(200).json(pagamentos);

        } catch (error) {
            console.error(error);

            res.status(500).json({
                mensagem: "Erro ao listar pagamentos."
            });
        }
    }


    async buscarPorId(req: Request, res: Response): Promise<void> {
        try {
            const id = Number(req.params.id);

            const pagamento = await this.pagamentoService.buscarPorId(id);

            if (!pagamento) {
                res.status(404).json({
                    mensagem: "Pagamento não encontrado."
                });
                return;
            }

            res.status(200).json(pagamento);

        } catch (error) {
            console.error(error);

            res.status(500).json({
                mensagem: "Erro ao buscar pagamento."
            });
        }
    }


    async atualizar(req: Request, res: Response): Promise<void> {
        try {
            const id = Number(req.params.id);

            const pagamento = await this.pagamentoService.atualizar(
                id,
                req.body
            );

            if (!pagamento) {
                res.status(404).json({
                    mensagem: "Pagamento não encontrado."
                });
                return;
            }

            res.status(200).json(pagamento);

        } catch (error) {
            console.error(error);

            res.status(500).json({
                mensagem: "Erro ao atualizar pagamento."
            });
        }
    }


    async deletar(req: Request, res: Response): Promise<void> {
        try {
            const id = Number(req.params.id);

            const pagamento = await this.pagamentoService.deletar(id);

            if (!pagamento) {
                res.status(404).json({
                    mensagem: "Pagamento não encontrado."
                });
                return;
            }

            res.status(200).json(pagamento);

        } catch (error) {
            console.error(error);

            res.status(500).json({
                mensagem: "Erro ao deletar pagamento."
            });
        }
    }
}