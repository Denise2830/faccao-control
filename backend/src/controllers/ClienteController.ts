import { Request, Response } from "express";
import { ClienteService } from "../services/ClienteService";

export class ClienteController {
    private clienteService = new ClienteService();

    async criar(req: Request, res: Response): Promise<void> {
        try {
            const cliente = await this.clienteService.criar(req.body);

            res.status(201).json(cliente);
        } catch (error) {
            console.error(error);

            res.status(500).json({
                mensagem: "Erro ao cadastrar cliente."
            });
        }
    }

    async listar(req: Request, res: Response): Promise<void> {
        try {
            const clientes = await this.clienteService.listar();

            res.status(200).json(clientes);
        } catch (error) {
            console.error(error);

            res.status(500).json({
                mensagem: "Erro ao listar clientes."
            });
        }
    }

    async buscarPorId(req: Request, res: Response): Promise<void> {
        try {
            const id = Number(req.params.id);

            const cliente = await this.clienteService.buscarPorId(id);

            if (!cliente) {
                res.status(404).json({
                    mensagem: "Cliente não encontrado."
                });
                return;
            }

            res.status(200).json(cliente);

        } catch (error) {
            console.error(error);

            res.status(500).json({
                mensagem: "Erro ao buscar cliente."
            });
        }
    }
    async atualizar(req: Request, res: Response): Promise<void> {
    try {
        const id = Number(req.params.id);

        const cliente = await this.clienteService.atualizar(id, req.body);

        if (!cliente) {
            res.status(404).json({
                mensagem: "Cliente não encontrado."
            });
            return;
        }

        res.status(200).json(cliente);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensagem: "Erro ao atualizar cliente."
        });
    }
}

    async deletar(req: Request, res: Response): Promise<void> {
        try {
            const id = Number(req.params.id);

            const cliente = await this.clienteService.deletar(id);

            if (!cliente) {
                res.status(404).json({
                    mensagem: "Cliente não encontrado."
                });
                return;
            }

            res.status(200).json(cliente);

        } catch (error) {
            console.error(error);

            res.status(500).json({
                mensagem: "Erro ao deletar cliente."
            });
        }
    }
}