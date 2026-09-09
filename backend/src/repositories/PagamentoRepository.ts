import pool from "../database/connection";
import { Pagamento } from "../models/Pagamento";

export class PagamentoRepository {

    async criar(pagamento: Pagamento): Promise<Pagamento> {

        const {
            ordem_id,
            valor_pago,
            status,
            observacao
        } = pagamento;

        const resultado = await pool.query(
            `INSERT INTO pagamentos
            (
                ordem_id,
                valor_pago,
                status,
                observacao
            )
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [
                ordem_id,
                valor_pago,
                status,
                observacao
            ]
        );

        return resultado.rows[0];
    }


    async listar(): Promise<Pagamento[]> {

        const resultado = await pool.query(
            `SELECT
                pagamentos.id,
                pagamentos.ordem_id,
                ordens_producao.descricao_peca,
                pagamentos.valor_pago,
                pagamentos.data_pagamento,
                pagamentos.status,
                pagamentos.observacao
            FROM pagamentos
            INNER JOIN ordens_producao
            ON ordens_producao.id = pagamentos.ordem_id
            ORDER BY pagamentos.id`
        );

        return resultado.rows;
    }


    async buscarPorId(id: number): Promise<Pagamento | null> {

        const resultado = await pool.query(
            `SELECT
                pagamentos.id,
                pagamentos.ordem_id,
                ordens_producao.descricao_peca,
                pagamentos.valor_pago,
                pagamentos.data_pagamento,
                pagamentos.status,
                pagamentos.observacao
            FROM pagamentos
            INNER JOIN ordens_producao
            ON ordens_producao.id = pagamentos.ordem_id
            WHERE pagamentos.id = $1`,
            [id]
        );

        return resultado.rows[0] || null;
    }


    async atualizar(
        id: number,
        pagamento: Pagamento
    ): Promise<Pagamento | null> {

        const {
            ordem_id,
            valor_pago,
            status,
            observacao
        } = pagamento;

        const resultado = await pool.query(
            `UPDATE pagamentos
             SET ordem_id = $1,
                 valor_pago = $2,
                 status = $3,
                 observacao = $4
             WHERE id = $5
             RETURNING *`,
            [
                ordem_id,
                valor_pago,
                status,
                observacao,
                id
            ]
        );

        return resultado.rows[0] || null;
    }


    async deletar(id: number): Promise<Pagamento | null> {

        const resultado = await pool.query(
            `DELETE FROM pagamentos
             WHERE id = $1
             RETURNING *`,
            [id]
        );

        return resultado.rows[0] || null;
    }
}