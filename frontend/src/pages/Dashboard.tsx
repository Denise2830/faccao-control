import { useEffect, useState } from "react";
import api from "../services/clienteService";

function Dashboard() {
  const [clientes, setClientes] = useState(0);
  const [costureiras, setCostureiras] = useState(0);
  const [ordens, setOrdens] = useState(0);
  const [pagamentos, setPagamentos] = useState(0);

  const [carregando, setCarregando] = useState(true);

  async function carregarResumo() {
    try {
      const [
        clientesResponse,
        costureirasResponse,
        ordensResponse,
        pagamentosResponse,
      ] = await Promise.all([
        api.get("/clientes"),
        api.get("/costureiras"),
        api.get("/ordens-producao"),
        api.get("/pagamentos"),
      ]);

      setClientes(clientesResponse.data.length);
      setCostureiras(costureirasResponse.data.length);
      setOrdens(ordensResponse.data.length);
      setPagamentos(pagamentosResponse.data.length);
    } catch (error) {
      console.error("Erro ao carregar resumo do dashboard:", error);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarResumo();
  }, []);

  return (
    <div>
      <h2>Bem-vinda, Denise! 👋</h2>

      <p>Resumo geral do sistema de controle de produção.</p>

      {carregando ? (
        <p>Carregando informações...</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          <div
            style={{
              background: "#ffffff",
              padding: "25px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ fontSize: "35px" }}>👥</div>
            <h3>Clientes</h3>
            <strong style={{ fontSize: "30px" }}>{clientes}</strong>
          </div>

          <div
            style={{
              background: "#ffffff",
              padding: "25px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ fontSize: "35px" }}>🧵</div>
            <h3>Costureiras</h3>
            <strong style={{ fontSize: "30px" }}>{costureiras}</strong>
          </div>

          <div
            style={{
              background: "#ffffff",
              padding: "25px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ fontSize: "35px" }}>📦</div>
            <h3>Ordens</h3>
            <strong style={{ fontSize: "30px" }}>{ordens}</strong>
          </div>

          <div
            style={{
              background: "#ffffff",
              padding: "25px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ fontSize: "35px" }}>💰</div>
            <h3>Pagamentos</h3>
            <strong style={{ fontSize: "30px" }}>{pagamentos}</strong>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;