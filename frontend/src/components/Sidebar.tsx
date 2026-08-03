import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>Faccao-Control</h2>

      <nav>
        <ul>
          <li>
            <Link to="/">🏠 Dashboard</Link>
          </li>

          <li>
            <Link to="/clientes">👥 Clientes</Link>
          </li>

          <li>
            <Link to="/costureiras">🧵 Costureiras</Link>
          </li>

          <li>
            <Link to="/ordens-producao">📦 Ordens</Link>
          </li>

          <li>
            <Link to="/pagamentos">💰 Pagamentos</Link>
          </li>

          <li>
            <Link to="/relatorios">📊 Relatórios</Link>
          </li>

          <li>
            <Link to="/configuracoes">⚙ Configurações</Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;