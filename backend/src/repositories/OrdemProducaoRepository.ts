import pool from "../database/connection";
import { OrdemProducao } from "../models/OrdemProducao";

export class OrdemProducaoRepository {

    async criar(ordem: OrdemProducao): Promise<OrdemProducao> {

        const {
            cliente_id,
            descricao_peca,
            quantidade_recebida,
            quantidade_entregue,
            valor_por_peca,
            status
        } = ordem;

        const resultado = await pool.query(
            `INSERT INTO ordens_producao
            (
                cliente_id,
                descricao_peca,
                quantidade_recebida,
                quantidade_entregue,
                valor_por_peca,
                status
            )
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *`,
            [
                cliente_id,
                descricao_peca,
                quantidade_recebida,
                quantidade_entregue,
                valor_por_peca,
                status
            ]
        );

        return resultado.rows[0];
    }


    async listar(): Promise<OrdemProducao[]> {

        const resultado = await pool.query(
            `SELECT
                ordens_producao.id,
                ordens_producao.cliente_id,
                clientes.nome AS cliente,
                ordens_producao.descricao_peca,
                ordens_producao.quantidade_recebida,
                ordens_producao.quantidade_entregue,
                ordens_producao.valor_por_peca,
                ordens_producao.status,
                ordens_producao.data_entrada,
                ordens_producao.data_saida
            FROM ordens_producao
            INNER JOIN clientes
            ON clientes.id = ordens_producao.cliente_id
            ORDER BY ordens_producao.id`
        );

        return resultado.rows;
    }


    async buscarPorId(id:number): Promise<OrdemProducao | null> {

        const resultado = await pool.query(
            `SELECT
                ordens_producao.id,
                clientes.nome AS cliente,
                ordens_producao.cliente_id,
                ordens_producao.descricao_peca,
                ordens_producao.quantidade_recebida,
                ordens_producao.quantidade_entregue,
                ordens_producao.valor_por_peca,
                ordens_producao.status,
                ordens_producao.data_entrada,
                ordens_producao.data_saida
            FROM ordens_producao
            INNER JOIN clientes
            ON clientes.id = ordens_producao.cliente_id
            WHERE ordens_producao.id = $1`,
            [id]
        );

        return resultado.rows[0] || null;
    }


    async atualizar(
        id: number,
        ordem: OrdemProducao
    ): Promise<OrdemProducao | null> {

        const {
            descricao_peca,
            quantidade_recebida,
            quantidade_entregue,
            valor_por_peca,
            status
        } = ordem;


        const resultado = await pool.query(
            `UPDATE ordens_producao
             SET descricao_peca = $1,
                 quantidade_recebida = $2,
                 quantidade_entregue = $3,
                 valor_por_peca = $4,
                 status = $5,
                 data_saida = CASE
                     WHEN $5::VARCHAR = 'Finalizado'
                     THEN CURRENT_TIMESTAMP
                     ELSE data_saida
                 END
             WHERE id = $6
             RETURNING *`,
            [
                descricao_peca,
                quantidade_recebida,
                quantidade_entregue,
                valor_por_peca,
                status,
                id
            ]
        );

        return resultado.rows[0] || null;
    }


    async deletar(id: number): Promise<OrdemProducao | null> {

        const resultado = await pool.query(
            `DELETE FROM ordens_producao
             WHERE id = $1
             RETURNING *`,
            [id]
        );

        return resultado.rows[0] || null;
    }
}