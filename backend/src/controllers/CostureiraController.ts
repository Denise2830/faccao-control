import { Request, Response } from "express";
import { CostureiraService } from "../services/CostureiraService";

export class CostureiraController {

    private service = new CostureiraService();


    async criar(req: Request, res: Response): Promise<void> {

        try {

            const costureira = await this.service.criar(req.body);

            res.status(201).json(costureira);

        } catch (error: any) {

            res.status(400).json({
                mensagem: error.message
            });
        }
    }


    async listar(req: Request, res: Response): Promise<void> {

        try {

            const costureiras = await this.service.listar();

            res.json(costureiras);

        } catch (error: any) {

            res.status(500).json({
                mensagem: error.message
            });
        }
    }


    async buscarPorId(req: Request, res: Response): Promise<void> {

        try {

            const id = Number(req.params.id);

            const costureira = await this.service.buscarPorId(id);


            if (!costureira) {

                res.status(404).json({
                    mensagem: "Costureira não encontrada"
                });

                return;
            }


            res.json(costureira);


        } catch (error: any) {

            res.status(500).json({
                mensagem: error.message
            });
        }
    }


    async atualizar(req: Request, res: Response): Promise<void> {

        try {

            const id = Number(req.params.id);

            const costureira =
                await this.service.atualizar(id, req.body);


            res.json(costureira);


        } catch (error: any) {

            res.status(400).json({
                mensagem: error.message
            });
        }
    }


    async deletar(req: Request, res: Response): Promise<void> {

        try {

            const id = Number(req.params.id);

            const costureira =
                await this.service.deletar(id);


            res.json(costureira);


        } catch (error: any) {

            res.status(400).json({
                mensagem: error.message
            });
        }
    }
}