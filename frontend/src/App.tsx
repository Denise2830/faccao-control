import "./App.css";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Clientes from "./pages/Clientes";
import Costureiras from "./pages/Costureiras";
import OrdensProducao from "./pages/OrdensProducao";
import Pagamentos from "./pages/Pagamentos";

function App() {
  return (
    <div className="layout">
      <Sidebar />

      <div className="content">
        <Header
          titulo="Faccao-Control"
          subtitulo="Sistema de Controle de Produção Têxtil"
        />

        <main className="main">
          <Routes>
            <Route path="/" element={<Dashboard />} />

            <Route path="/clientes" element={<Clientes />} />

            <Route
              path="/costureiras"
              element={<Costureiras />}
            />

            <Route
              path="/ordens-producao"
              element={<OrdensProducao />}
            />

            <Route
              path="/pagamentos"
              element={<Pagamentos />}
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;