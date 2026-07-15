import { Costureira } from "../models/Costureira";
import { CostureiraRepository } from "../repositories/CostureiraRepository";

export class CostureiraService {

    private repository = new CostureiraRepository();


    async criar(costureira: Costureira): Promise<Costureira> {

        if (!costureira.nome) {
            throw new Error("Nome da costureira é obrigatório");
        }

        if (!costureira.valor_por_peca) {
            throw new Error("Valor por peça é obrigatório");
        }

        return await this.repository.criar(costureira);
    }


    async listar(): Promise<Costureira[]> {

        return await this.repository.listar();
    }


    async buscarPorId(id: number): Promise<Costureira | null> {

        return await this.repository.buscarPorId(id);
    }


    async atualizar(
        id: number,
        costureira: Costureira
    ): Promise<Costureira | null> {

        const existente = await this.repository.buscarPorId(id);

        if (!existente) {
            throw new Error("Costureira não encontrada");
        }

        return await this.repository.atualizar(id, costureira);
    }


    async deletar(id: number): Promise<Costureira | null> {

        const existente = await this.repository.buscarPorId(id);

        if (!existente) {
            throw new Error("Costureira não encontrada");
        }

        return await this.repository.deletar(id);
    }
}