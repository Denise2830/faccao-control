export interface Pagamento {
    id?: number;
    ordem_id: number;
    valor_pago: number;
    data_pagamento?: Date;
    status: string;
    observacao?: string;
}