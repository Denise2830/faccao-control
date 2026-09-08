import { OrdemProducao } from "../models/OrdemProducao";
import { OrdemProducaoRepository } from "../repositories/OrdemProducaoRepository";

export class OrdemProducaoService {
    private ordemRepository: OrdemProducaoRepository;

    constructor() {
        this.ordemRepository = new OrdemProducaoRepository();
    }

    async criar(ordem: OrdemProducao): Promise<OrdemProducao> {
        return await this.ordemRepository.criar(ordem);
    }

    async listar(): Promise<OrdemProducao[]> {
        return await this.ordemRepository.listar();
    }

    async buscarPorId(id: number): Promise<OrdemProducao | null> {
        return await this.ordemRepository.buscarPorId(id);
    }

    async atualizar(
        id: number,
        ordem: OrdemProducao
    ): Promise<OrdemProducao | null> {
        return await this.ordemRepository.atualizar(id, ordem);
    }

    async deletar(id: number): Promise<OrdemProducao | null> {
        return await this.ordemRepository.deletar(id);
    }
}