import { Cliente } from "../models/Cliente";
import { ClienteRepository } from "../repositories/ClienteRepository";

export class ClienteService {
    private clienteRepository = new ClienteRepository();

    async criar(cliente: Cliente): Promise<Cliente> {
        return await this.clienteRepository.criar(cliente);
    }

    async listar(): Promise<Cliente[]> {
        return await this.clienteRepository.listar();
    }

    async buscarPorId(id: number): Promise<Cliente | null> {
        return await this.clienteRepository.buscarPorId(id);
    }

    async atualizar(id: number, cliente: Cliente): Promise<Cliente | null> {
        return await this.clienteRepository.atualizar(id, cliente);
    }

    async deletar(id: number): Promise<Cliente | null> {
        return await this.clienteRepository.deletar(id);
    }
}