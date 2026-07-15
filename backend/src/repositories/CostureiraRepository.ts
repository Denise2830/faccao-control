import pool from "../database/connection";
import { Costureira } from "../models/Costureira";

export class CostureiraRepository {

    async criar(costureira: Costureira): Promise<Costureira> {
        const {
            nome,
            cpf,
            telefone,
            endereco,
            valor_por_peca
        } = costureira;

        const resultado = await pool.query(
            `INSERT INTO costureiras
            (nome, cpf, telefone, endereco, valor_por_peca)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *`,
            [
                nome,
                cpf,
                telefone,
                endereco,
                valor_por_peca
            ]
        );

        return resultado.rows[0];
    }


    async listar(): Promise<Costureira[]> {

        const resultado = await pool.query(
            "SELECT * FROM costureiras ORDER BY id"
        );

        return resultado.rows;
    }


    async buscarPorId(id: number): Promise<Costureira | null> {

        const resultado = await pool.query(
            "SELECT * FROM costureiras WHERE id = $1",
            [id]
        );

        return resultado.rows[0] || null;
    }


    async atualizar(
        id: number,
        costureira: Costureira
    ): Promise<Costureira | null> {

        const {
            nome,
            cpf,
            telefone,
            endereco,
            valor_por_peca,
            ativo
        } = costureira;


        const resultado = await pool.query(
            `UPDATE costureiras
             SET nome = $1,
                 cpf = $2,
                 telefone = $3,
                 endereco = $4,
                 valor_por_peca = $5,
                 ativo = $6
             WHERE id = $7
             RETURNING *`,
            [
                nome,
                cpf,
                telefone,
                endereco,
                valor_por_peca,
                ativo,
                id
            ]
        );

        return resultado.rows[0] || null;
    }


    async deletar(id: number): Promise<Costureira | null> {

        const resultado = await pool.query(
            "DELETE FROM costureiras WHERE id = $1 RETURNING *",
            [id]
        );

        return resultado.rows[0] || null;
    }
}