import { useEffect, useState } from "react";
import api from "../services/clienteService";

interface Cliente {
  id: number;
  nome: string;
}

interface Ordem {
  id?: number;
  cliente_id: number;
  cliente?: string;
  descricao_peca: string;
  quantidade_recebida: number;
  quantidade_entregue: number;
  valor_por_peca: number;
  status: string;
  data_entrada?: string;
  data_saida?: string;
}

function OrdensProducao() {
  const [ordens, setOrdens] = useState<Ordem[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);

  const [carregando, setCarregando] = useState(true);
  const [modalAberto, setModalAberto] = useState(false);

  const [clienteId, setClienteId] = useState("");
  const [descricaoPeca, setDescricaoPeca] = useState("");
  const [quantidadeRecebida, setQuantidadeRecebida] = useState("");
  const [quantidadeEntregue, setQuantidadeEntregue] = useState("");
  const [valorPorPeca, setValorPorPeca] = useState("");
  const [status, setStatus] = useState("Pendente");

  const [ordemEditando, setOrdemEditando] = useState<number | null>(null);
  const [pesquisa, setPesquisa] = useState("");

  async function carregarOrdens() {
    try {
      const response = await api.get("/ordens-producao");
      setOrdens(response.data);
    } catch (error) {
      console.error("Erro ao buscar ordens:", error);
      alert("Erro ao carregar ordens de produção.");
    } finally {
      setCarregando(false);
    }
  }

  async function carregarClientes() {
    try {
      const response = await api.get("/clientes");
      setClientes(response.data);
    } catch (error) {
      console.error("Erro ao buscar clientes:", error);
      alert("Erro ao carregar clientes.");
    }
  }

  useEffect(() => {
    carregarOrdens();
    carregarClientes();
  }, []);

  function limparFormulario() {
    setClienteId("");
    setDescricaoPeca("");
    setQuantidadeRecebida("");
    setQuantidadeEntregue("");
    setValorPorPeca("");
    setStatus("Pendente");
    setOrdemEditando(null);
  }

  function abrirNovaOrdem() {
    limparFormulario();
    setModalAberto(true);
  }

  function editarOrdem(ordem: Ordem) {
    setOrdemEditando(ordem.id ?? null);
    setClienteId(String(ordem.cliente_id));
    setDescricaoPeca(ordem.descricao_peca);
    setQuantidadeRecebida(String(ordem.quantidade_recebida));
    setQuantidadeEntregue(String(ordem.quantidade_entregue));
    setValorPorPeca(String(ordem.valor_por_peca));
    setStatus(ordem.status);
    setModalAberto(true);
  }

  async function salvarOrdem() {
    if (!clienteId) {
      alert("Selecione um cliente.");
      return;
    }

    if (!descricaoPeca.trim()) {
      alert("Informe a descrição da peça.");
      return;
    }

    if (!quantidadeRecebida) {
      alert("Informe a quantidade recebida.");
      return;
    }

    if (!valorPorPeca) {
      alert("Informe o valor por peça.");
      return;
    }

    const dados = {
      cliente_id: Number(clienteId),
      descricao_peca: descricaoPeca,
      quantidade_recebida: Number(quantidadeRecebida),
      quantidade_entregue: Number(quantidadeEntregue || 0),
      valor_por_peca: Number(valorPorPeca),
      status,
    };

    try {
      if (ordemEditando !== null) {
        await api.put(`/ordens-producao/${ordemEditando}`, dados);
      } else {
        await api.post("/ordens-producao", dados);
      }

      await carregarOrdens();

      limparFormulario();
      setModalAberto(false);

      alert(
        ordemEditando !== null
          ? "Ordem atualizada com sucesso!"
          : "Ordem cadastrada com sucesso!"
      );
    } catch (error) {
      console.error("Erro ao salvar ordem:", error);
      alert("Erro ao salvar ordem de produção.");
    }
  }

  async function excluirOrdem(id: number) {
    const confirmar = window.confirm(
      "Tem certeza que deseja excluir esta ordem de produção?"
    );

    if (!confirmar) {
      return;
    }

    try {
      await api.delete(`/ordens-producao/${id}`);

      await carregarOrdens();

      alert("Ordem excluída com sucesso!");
    } catch (error) {
      console.error("Erro ao excluir ordem:", error);
      alert("Erro ao excluir ordem de produção.");
    }
  }

  const ordensFiltradas = ordens.filter((ordem) => {
    const texto = pesquisa.toLowerCase();

    return (
      ordem.cliente?.toLowerCase().includes(texto) ||
      ordem.descricao_peca.toLowerCase().includes(texto) ||
      ordem.status.toLowerCase().includes(texto)
    );
  });

  function formatarData(data?: string) {
    if (!data) {
      return "-";
    }

    return new Date(data).toLocaleDateString("pt-BR");
  }

  return (
    <div className="clientes-page">
      <div className="clientes-header">
        <div>
          <h2>📦 Ordens de Produção ({ordensFiltradas.length})</h2>
        </div>

        <button onClick={abrirNovaOrdem}>
          + Nova Ordem
        </button>
      </div>

      <div className="filtro-clientes">
        <input
          type="text"
          placeholder="🔎 Pesquisar ordem..."
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
        />
      </div>

      <table className="tabela-clientes">
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Peça</th>
            <th>Recebidas</th>
            <th>Entregues</th>
            <th>Valor/Peça</th>
            <th>Status</th>
            <th>Entrada</th>
            <th>Saída</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {carregando ? (
            <tr>
              <td colSpan={9}>Carregando...</td>
            </tr>
          ) : ordensFiltradas.length === 0 ? (
            <tr>
              <td colSpan={9}>Nenhuma ordem encontrada.</td>
            </tr>
          ) : (
            ordensFiltradas.map((ordem) => (
              <tr key={ordem.id}>
                <td>{ordem.cliente}</td>
                <td>{ordem.descricao_peca}</td>
                <td>{ordem.quantidade_recebida}</td>
                <td>{ordem.quantidade_entregue}</td>
                <td>
                  R$ {Number(ordem.valor_por_peca).toFixed(2)}
                </td>
                <td>{ordem.status}</td>
                <td>{formatarData(ordem.data_entrada)}</td>
                <td>{formatarData(ordem.data_saida)}</td>

                <td>
                  <button onClick={() => editarOrdem(ordem)}>
                    ✏️ Editar
                  </button>

                  <button onClick={() => excluirOrdem(ordem.id!)}>
                    🗑️ Excluir
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {modalAberto && (
        <div className="modal-fundo">
          <div className="modal">
            <h2>
              {ordemEditando !== null
                ? "✏️ Editar Ordem"
                : "➕ Nova Ordem"}
            </h2>

            <label>Cliente</label>
            <select
              value={clienteId}
              onChange={(e) => setClienteId(e.target.value)}
            >
              <option value="">Selecione um cliente</option>

              {clientes.map((cliente) => (
                <option key={cliente.id} value={cliente.id}>
                  {cliente.nome}
                </option>
              ))}
            </select>

            <label>Descrição da peça</label>
            <input
              type="text"
              value={descricaoPeca}
              onChange={(e) => setDescricaoPeca(e.target.value)}
              placeholder="Ex.: Camiseta"
            />

            <label>Quantidade recebida</label>
            <input
              type="number"
              min="1"
              value={quantidadeRecebida}
              onChange={(e) => setQuantidadeRecebida(e.target.value)}
              placeholder="Ex.: 100"
            />

            <label>Quantidade entregue</label>
            <input
              type="number"
              min="0"
              value={quantidadeEntregue}
              onChange={(e) => setQuantidadeEntregue(e.target.value)}
              placeholder="Ex.: 50"
            />

            <label>Valor por peça</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={valorPorPeca}
              onChange={(e) => setValorPorPeca(e.target.value)}
              placeholder="Ex.: 2.50"
            />

            <label>Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Pendente">Pendente</option>
              <option value="Em produção">Em produção</option>
              <option value="Finalizado">Finalizado</option>
            </select>

            <div className="modal-botoes">
              <button
                onClick={() => {
                  limparFormulario();
                  setModalAberto(false);
                }}
              >
                Cancelar
              </button>

              <button onClick={salvarOrdem}>
                {ordemEditando !== null ? "Atualizar" : "Salvar"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrdensProducao;