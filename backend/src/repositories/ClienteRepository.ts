import pool from "../database/connection";
import { Cliente } from "../models/Cliente";

export class ClienteRepository {

    async criar(cliente: Cliente): Promise<Cliente> {
        const { nome, cpf_cnpj, telefone, email, cidade } = cliente;

        const resultado = await pool.query(
            `INSERT INTO clientes
            (nome, cpf_cnpj, telefone, email, cidade)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *`,
            [nome, cpf_cnpj, telefone, email, cidade]
        );

        return resultado.rows[0];
    }

    async listar(): Promise<Cliente[]> {
        const resultado = await pool.query(
            "SELECT * FROM clientes ORDER BY id"
        );

        return resultado.rows;
    }

    async buscarPorId(id: number): Promise<Cliente | null> {
        const resultado = await pool.query(
            "SELECT * FROM clientes WHERE id = $1",
            [id]
        );

        return resultado.rows[0] || null;
    }

    async atualizar(id: number, cliente: Cliente): Promise<Cliente | null> {
    const { nome, cpf_cnpj, telefone, email, cidade } = cliente;

    const resultado = await pool.query(
        `UPDATE clientes
         SET nome = $1,
             cpf_cnpj = $2,
             telefone = $3,
             email = $4,
             cidade = $5
         WHERE id = $6
         RETURNING *`,
        [nome, cpf_cnpj, telefone, email, cidade, id]
    );

    return resultado.rows[0] || null;
}

    async deletar(id: number): Promise<Cliente | null> {
    const resultado = await pool.query(
        "DELETE FROM clientes WHERE id = $1 RETURNING *",
        [id]
    );

    return resultado.rows[0] || null;
}
}