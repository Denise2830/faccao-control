import express from "express";
import clienteRoutes from "./routes/clienteRoutes";
import ordemProducaoRoutes from "./routes/OrdemProducaoRoutes";

const app = express();

app.use(express.json());

// Rota de teste
app.get("/", (req, res) => {
    res.send("API funcionando corretamente!");
});

// Rotas de clientes
app.use("/clientes", clienteRoutes);

app.use("/ordens-producao", ordemProducaoRoutes);

export default app;