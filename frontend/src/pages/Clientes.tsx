import { useEffect, useState } from "react";
import api from "../services/clienteService";

interface Cliente {
  id: number;
  nome: string;
  telefone: string;
  cidade: string;
  cpf_cnpj: string;
  email: string;
}

function Clientes() {
  const [modalAberto, setModalAberto] = useState(false);

  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cidade, setCidade] = useState("");

  const [clienteEditando, setClienteEditando] = useState<number | null>(null);

  const [pesquisa, setPesquisa] = useState("");

  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [carregando, setCarregando] = useState(true);

  async function carregarClientes() {
    try {
      const response = await api.get("/clientes");
      setClientes(response.data);
    } catch (error) {
      console.error("Erro ao buscar clientes:", error);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarClientes();
  }, []);

  function limparFormulario() {
    setNome("");
    setTelefone("");
    setCidade("");
    setClienteEditando(null);
  }

  function editarCliente(cliente: Cliente) {
    setClienteEditando(cliente.id);
    setNome(cliente.nome);
    setTelefone(cliente.telefone);
    setCidade(cliente.cidade);
    setModalAberto(true);
  }

  async function excluirCliente(id: number) {
    const confirmar = window.confirm(
      "Tem certeza que deseja excluir este cliente?"
    );

    if (!confirmar) {
      return;
    }

    try {
      await api.delete(`/clientes/${id}`);

      await carregarClientes();
    } catch (error) {
      console.error(error);
      alert("Erro ao excluir cliente.");
    }
  }

  async function salvarCliente() {
    if (!nome.trim()) {
      alert("Informe o nome do cliente.");
      return;
    }

    try {
      if (clienteEditando !== null) {
        await api.put(`/clientes/${clienteEditando}`, {
          nome,
          telefone,
          cidade,
          cpf_cnpj: "",
          email: "",
        });
      } else {
        await api.post("/clientes", {
          nome,
          telefone,
          cidade,
          cpf_cnpj: "",
          email: "",
        });
      }

      await carregarClientes();

      limparFormulario();

      setModalAberto(false);
    } catch (error) {
      console.error(error);
      alert("Erro ao salvar cliente.");
    }
  }

  const clientesFiltrados = clientes.filter((cliente) => {
    const termo = pesquisa.toLowerCase();

    return (
      cliente.nome.toLowerCase().includes(termo) ||
      cliente.telefone.toLowerCase().includes(termo) ||
      cliente.cidade.toLowerCase().includes(termo)
    );
  });

  return (
    <div className="clientes-page">
      <div className="clientes-header">
        <h2>👥 Clientes ({clientes.length})</h2>

        <button
          className="btn-novo"
          onClick={() => {
            limparFormulario();
            setModalAberto(true);
          }}
        >
          + Novo Cliente
        </button>
      </div>

      <input
        className="pesquisa"
        type="text"
        placeholder="Pesquisar cliente..."
        value={pesquisa}
        onChange={(e) => setPesquisa(e.target.value)}
      />

      <table className="tabela-clientes">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Telefone</th>
            <th>Cidade</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {carregando ? (
            <tr>
              <td colSpan={4}>Carregando...</td>
            </tr>
          ) : clientesFiltrados.length === 0 ? (
            <tr>
              <td colSpan={4}>Nenhum cliente encontrado.</td>
            </tr>
          ) : (
            clientesFiltrados.map((cliente) => (
              <tr key={cliente.id}>
                <td>{cliente.nome}</td>
                <td>{cliente.telefone}</td>
                <td>{cliente.cidade}</td>

                <td>
                  <button
                    className="btn-editar"
                    onClick={() => editarCliente(cliente)}
                  >
                    ✏️ Editar
                  </button>

                  <button
                    className="btn-excluir"
                    onClick={() => excluirCliente(cliente.id)}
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
              {clienteEditando !== null
                ? "Editar Cliente"
                : "Novo Cliente"}
            </h2>

            <input
              type="text"
              placeholder="Nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />

            <input
              type="text"
              placeholder="Telefone"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
            />

            <input
              type="text"
              placeholder="Cidade"
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
            />

            <div className="modal-botoes">
              <button
                className="btn-salvar"
                onClick={salvarCliente}
              >
                {clienteEditando !== null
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

export default Clientes;