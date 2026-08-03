import { useEffect, useState } from "react";
import api from "../services/clienteService";

function OrdensProducao() {
  const [ordens, setOrdens] = useState<any[]>([]);
  const [carregando, setCarregando] = useState(true);

  async function carregarOrdens() {
    try {
      const response = await api.get("/ordens-producao");
      setOrdens(response.data);
    } catch (error) {
      console.error("Erro ao buscar ordens:", error);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarOrdens();
  }, []);

  return (
    <div className="clientes-page">
      <div className="clientes-header">
        <h2>📦 Ordens de Produção ({ordens.length})</h2>
      </div>

      <table className="tabela-clientes">
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Peça</th>
            <th>Recebidas</th>
            <th>Entregues</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {carregando ? (
            <tr>
              <td colSpan={5}>Carregando...</td>
            </tr>
          ) : ordens.length === 0 ? (
            <tr>
              <td colSpan={5}>Nenhuma ordem cadastrada.</td>
            </tr>
          ) : (
            ordens.map((ordem) => (
              <tr key={ordem.id}>
                <td>{ordem.cliente}</td>
                <td>{ordem.descricao_peca}</td>
                <td>{ordem.quantidade_recebida}</td>
                <td>{ordem.quantidade_entregue}</td>
                <td>{ordem.status}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default OrdensProducao;