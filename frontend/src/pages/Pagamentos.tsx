import { useEffect, useState } from "react";
import api from "../services/clienteService";

interface Ordem {
  id: number;
  cliente_id: number;
  cliente?: string;
  descricao_peca: string;
  quantidade_recebida: number;
  quantidade_entregue: number;
  valor_por_peca: number;
  status: string;
}

interface Pagamento {
  id: number;
  ordem_id: number;
  descricao_peca?: string;
  valor_pago: number;
  data_pagamento: string;
  status: string;
  observacao?: string;
}

function Pagamentos() {
  const [pagamentos, setPagamentos] = useState<Pagamento[]>([]);
  const [ordens, setOrdens] = useState<Ordem[]>([]);

  const [carregando, setCarregando] = useState(true);
  const [modalAberto, setModalAberto] = useState(false);

  const [ordemId, setOrdemId] = useState("");
  const [valorPago, setValorPago] = useState("");
  const [status, setStatus] = useState("Pendente");
  const [observacao, setObservacao] = useState("");

  const [pagamentoEditando, setPagamentoEditando] = useState<number | null>(
    null
  );

  const [pesquisa, setPesquisa] = useState("");

  async function carregarPagamentos() {
    try {
      const response = await api.get("/pagamentos");
      setPagamentos(response.data);
    } catch (error) {
      console.error("Erro ao buscar pagamentos:", error);
      alert("Erro ao carregar pagamentos.");
    } finally {
      setCarregando(false);
    }
  }

  async function carregarOrdens() {
    try {
      const response = await api.get("/ordens-producao");
      setOrdens(response.data);
    } catch (error) {
      console.error("Erro ao buscar ordens:", error);
      alert("Erro ao carregar ordens de produção.");
    }
  }

  useEffect(() => {
    carregarPagamentos();
    carregarOrdens();
  }, []);

  function limparFormulario() {
    setOrdemId("");
    setValorPago("");
    setStatus("Pendente");
    setObservacao("");
    setPagamentoEditando(null);
  }

  function abrirNovoPagamento() {
    limparFormulario();
    setModalAberto(true);
  }

  function editarPagamento(pagamento: Pagamento) {
    setPagamentoEditando(pagamento.id);
    setOrdemId(String(pagamento.ordem_id));
    setValorPago(String(pagamento.valor_pago));
    setStatus(pagamento.status);
    setObservacao(pagamento.observacao || "");
    setModalAberto(true);
  }

  async function salvarPagamento() {
    if (!ordemId) {
      alert("Selecione uma ordem de produção.");
      return;
    }

    if (!valorPago || Number(valorPago) <= 0) {
      alert("Informe um valor de pagamento válido.");
      return;
    }

    const dados = {
      ordem_id: Number(ordemId),
      valor_pago: Number(valorPago),
      status,
      observacao,
    };

    try {
      if (pagamentoEditando !== null) {
        await api.put(`/pagamentos/${pagamentoEditando}`, dados);
      } else {
        await api.post("/pagamentos", dados);
      }

      await carregarPagamentos();

      limparFormulario();
      setModalAberto(false);

      alert(
        pagamentoEditando !== null
          ? "Pagamento atualizado com sucesso!"
          : "Pagamento cadastrado com sucesso!"
      );
    } catch (error) {
      console.error("Erro ao salvar pagamento:", error);
      alert("Erro ao salvar pagamento.");
    }
  }

  async function excluirPagamento(id: number) {
    const confirmar = window.confirm(
      "Tem certeza que deseja excluir este pagamento?"
    );

    if (!confirmar) {
      return;
    }

    try {
      await api.delete(`/pagamentos/${id}`);

      await carregarPagamentos();

      alert("Pagamento excluído com sucesso!");
    } catch (error) {
      console.error("Erro ao excluir pagamento:", error);
      alert("Erro ao excluir pagamento.");
    }
  }

  function formatarData(data?: string) {
    if (!data) {
      return "-";
    }

    return new Date(data).toLocaleDateString("pt-BR");
  }

  const pagamentosFiltrados = pagamentos.filter((pagamento) => {
    const termo = pesquisa.toLowerCase();

    return (
      String(pagamento.ordem_id).includes(termo) ||
      pagamento.descricao_peca?.toLowerCase().includes(termo) ||
      pagamento.status.toLowerCase().includes(termo)
    );
  });

  return (
    <div className="clientes-page">
      <div className="clientes-header">
        <h2>💰 Pagamentos ({pagamentosFiltrados.length})</h2>

        <button
          className="btn-novo"
          onClick={abrirNovoPagamento}
        >
          + Novo Pagamento
        </button>
      </div>

      <input
        className="pesquisa"
        type="text"
        placeholder="Pesquisar pagamento..."
        value={pesquisa}
        onChange={(e) => setPesquisa(e.target.value)}
      />

      <table className="tabela-clientes">
        <thead>
          <tr>
            <th>Ordem</th>
            <th>Peça</th>
            <th>Valor Pago</th>
            <th>Data</th>
            <th>Status</th>
            <th>Observação</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {carregando ? (
            <tr>
              <td colSpan={7}>Carregando...</td>
            </tr>
          ) : pagamentosFiltrados.length === 0 ? (
            <tr>
              <td colSpan={7}>Nenhum pagamento encontrado.</td>
            </tr>
          ) : (
            pagamentosFiltrados.map((pagamento) => (
              <tr key={pagamento.id}>
                <td>#{pagamento.ordem_id}</td>

                <td>{pagamento.descricao_peca || "-"}</td>

                <td>
                  R$ {Number(pagamento.valor_pago).toFixed(2)}
                </td>

                <td>{formatarData(pagamento.data_pagamento)}</td>

                <td>{pagamento.status}</td>

                <td>{pagamento.observacao || "-"}</td>

                <td>
                  <button
                    className="btn-editar"
                    onClick={() => editarPagamento(pagamento)}
                  >
                    ✏️ Editar
                  </button>

                  <button
                    className="btn-excluir"
                    onClick={() => excluirPagamento(pagamento.id)}
                  >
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
              {pagamentoEditando !== null
                ? "Editar Pagamento"
                : "Novo Pagamento"}
            </h2>

            <label>Ordem de Produção</label>

            <select
              value={ordemId}
              onChange={(e) => setOrdemId(e.target.value)}
            >
              <option value="">Selecione uma ordem</option>

              {ordens.map((ordem) => (
                <option key={ordem.id} value={ordem.id}>
                  Ordem #{ordem.id} -{" "}
                  {ordem.descricao_peca}
                  {ordem.cliente
                    ? ` - ${ordem.cliente}`
                    : ""}
                </option>
              ))}
            </select>

            <label>Valor Pago</label>

            <input
               type="number"
               min="0"
               step="0.01"
               placeholder="Ex.: 1050.00"
               value={valorPago}
               onChange={(e) => setValorPago(e.target.value)}
            />

            <label>Status</label>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Pendente">Pendente</option>
              <option value="Pago">Pago</option>
            </select>

            <label>Observação</label>

            <input
              type="text"
              placeholder="Ex.: Pagamento da produção"
              value={observacao}
              onChange={(e) => setObservacao(e.target.value)}
            />

            <div className="modal-botoes">
              <button
                className="btn-salvar"
                onClick={salvarPagamento}
              >
                {pagamentoEditando !== null
                  ? "Atualizar"
                  : "Salvar"}
              </button>

              <button
                className="btn-cancelar"
                onClick={() => {
                  limparFormulario();
                  setModalAberto(false);
                }}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Pagamentos;