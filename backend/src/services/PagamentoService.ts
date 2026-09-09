import { Pagamento } from "../models/Pagamento";
import { PagamentoRepository } from "../repositories/PagamentoRepository";

export class PagamentoService {

    private pagamentoRepository: PagamentoRepository;

    constructor() {
        this.pagamentoRepository = new PagamentoRepository();
    }

    async criar(pagamento: Pagamento): Promise<Pagamento> {
        return await this.pagamentoRepository.criar(pagamento);
    }

    async listar(): Promise<Pagamento[]> {
        return await this.pagamentoRepository.listar();
    }

    async buscarPorId(id: number): Promise<Pagamento | null> {
        return await this.pagamentoRepository.buscarPorId(id);
    }

    async atualizar(
        id: number,
        pagamento: Pagamento
    ): Promise<Pagamento | null> {
        return await this.pagamentoRepository.atualizar(id, pagamento);
    }

    async deletar(id: number): Promise<Pagamento | null> {
        return await this.pagamentoRepository.deletar(id);
    }
}