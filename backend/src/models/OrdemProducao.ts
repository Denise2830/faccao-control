export interface OrdemProducao {
    id?: number;
    cliente_id: number;
    descricao_peca: string;
    quantidade_recebida: number;
    quantidade_entregue: number;
    valor_por_peca: number;
    status: string;
    data_entrada?: Date;
    data_saida?: Date;
}