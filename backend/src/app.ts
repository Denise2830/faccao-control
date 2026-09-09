import express from "express";

import cors from "cors";

import clienteRoutes from "./routes/clienteRoutes";

import costureiraRoutes from "./routes/CostureiraRoutes";

import ordemProducaoRoutes from "./routes/ordemProducaoRoutes";

import pagamentoRoutes from "./routes/PagamentoRoutes";

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {

    res.send("API funcionando corretamente!");

});

app.use("/clientes", clienteRoutes);

app.use("/costureiras", costureiraRoutes);

app.use("/ordens-producao", ordemProducaoRoutes);

app.use("/pagamentos", pagamentoRoutes);

export default app;