import { useEffect, useState } from "react";
import api from "../services/clienteService";

interface Costureira {
  id: number;
  nome: string;
  telefone: string;
  valor_por_peca: number;
}

function Costureiras() {
  const [modalAberto, setModalAberto] = useState(false);

  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [valorPorPeca, setValorPorPeca] = useState("");

  const [costureiraEditando, setCostureiraEditando] =
    useState<number | null>(null);

  const [pesquisa, setPesquisa] = useState("");

  const [costureiras, setCostureiras] =
    useState<Costureira[]>([]);

  const [carregando, setCarregando] =
    useState(true);

  async function carregarCostureiras() {
    try {
      const response = await api.get("/costureiras");

      setCostureiras(response.data);

    } catch (error) {

      console.error("Erro ao buscar costureiras:", error);

    } finally {

      setCarregando(false);

    }
  }

  useEffect(() => {
    carregarCostureiras();
  }, []);

  function limparFormulario() {
    setNome("");
    setTelefone("");
    setValorPorPeca("");
    setCostureiraEditando(null);
  }

  function editarCostureira(costureira: Costureira) {
    setCostureiraEditando(costureira.id);

    setNome(costureira.nome);
    setTelefone(costureira.telefone);
    setValorPorPeca(
      String(costureira.valor_por_peca)
    );

    setModalAberto(true);
  }

  async function excluirCostureira(id: number) {

    const confirmar = window.confirm(
      "Tem certeza que deseja excluir esta costureira?"
    );

    if (!confirmar) return;

    try {

      await api.delete(`/costureiras/${id}`);

      await carregarCostureiras();

    } catch (error) {

      console.error(error);

      alert("Erro ao excluir.");

    }

  }

    async function salvarCostureira() {

    if (!nome.trim()) {
      alert("Informe o nome da costureira.");
      return;
    }

    if (!valorPorPeca.trim()) {
      alert("Informe o valor por peça.");
      return;
    }

    try {

      if (costureiraEditando !== null) {

        await api.put(`/costureiras/${costureiraEditando}`, {
          nome,
          telefone,
          valor_por_peca: Number(valorPorPeca),
        });

      } else {

        await api.post("/costureiras", {
          nome,
          telefone,
          valor_por_peca: Number(valorPorPeca),
        });

      }

      await carregarCostureiras();

      limparFormulario();

      setModalAberto(false);

    } catch (error) {

      console.error(error);

      alert("Erro ao salvar costureira.");

    }
  }

  const costureirasFiltradas = costureiras.filter((costureira) => {

    const termo = pesquisa.toLowerCase();

    return (
      costureira.nome.toLowerCase().includes(termo) ||
      costureira.telefone.toLowerCase().includes(termo)
    );

  });

  return (
    <div className="clientes-page">

      <div className="clientes-header">

        <h2>🧵 Costureiras ({costureiras.length})</h2>

        <button
          className="btn-novo"
          onClick={() => setModalAberto(true)}
        >
          + Nova Costureira
        </button>

      </div>

      <input
        className="pesquisa"
        type="text"
        placeholder="Pesquisar costureira..."
        value={pesquisa}
        onChange={(e) => setPesquisa(e.target.value)}
      />

      <table className="tabela-clientes">

        <thead>

          <tr>
            <th>Nome</th>
            <th>Telefone</th>
            <th>Valor/Peça</th>
            <th>Ações</th>
          </tr>

        </thead>

        <tbody>

          {carregando ? (

            <tr>
              <td colSpan={4}>Carregando...</td>
            </tr>

          ) : costureirasFiltradas.length === 0 ? (

            <tr>
              <td colSpan={4}>Nenhuma costureira encontrada.</td>
            </tr>

          ) : (

            costureirasFiltradas.map((costureira) => (

              <tr key={costureira.id}>

                <td>{costureira.nome}</td>

                <td>{costureira.telefone}</td>

                <td>
                  R$ {Number(costureira.valor_por_peca).toFixed(2)}
                </td>

                <td>

                  <button
                    className="btn-editar"
                    onClick={() => editarCostureira(costureira)}
                  >
                    ✏️ Editar
                  </button>

                  <button
                    className="btn-excluir"
                    onClick={() => excluirCostureira(costureira.id)}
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
              {costureiraEditando !== null
                ? "Editar Costureira"
                : "Nova Costureira"}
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
              type="number"
              placeholder="Valor por peça"
              value={valorPorPeca}
              onChange={(e) => setValorPorPeca(e.target.value)}
            />

            <div className="modal-botoes">

              <button
                className="btn-salvar"
                onClick={salvarCostureira}
              >
                {costureiraEditando !== null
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

export default Costureiras;