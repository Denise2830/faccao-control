import express from "express";
import clienteRoutes from "./routes/clienteRoutes";
import costureiraRoutes from "./routes/CostureiraRoutes";

const app = express();

app.use(express.json());


// Rota de teste
app.get("/", (req, res) => {
    res.send("API funcionando corretamente!");
});


// Rotas de clientes
app.use("/clientes", clienteRoutes);


// Rotas de costureiras
app.use("/costureiras", costureiraRoutes);


export default app;