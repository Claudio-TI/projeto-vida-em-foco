import React, { useState, useEffect } from "react";
import CadastroUsuario from "./components/CadastroUsuario";
import RegistroRotina from "./components/RegistroRotina";
import PainelIndicadores from "./components/PainelIndicadores";
import Alertas from "./components/Alertas";
import "./styles/styles.css";
function App() {
  const [usuario, setUsuario] = useState("");
  const [rotina, setRotina] = useState(null);

  // Carrega os dados iniciais do LocalStorage ao montar o App
  useEffect(() => {
    const usuarioSalvo = localStorage.getItem("usuario");
    const rotinaSalva = localStorage.getItem("rotina");

    if (usuarioSalvo) setUsuario(usuarioSalvo);
    if (rotinaSalva) setRotina(JSON.parse(rotinaSalva));
  }, []);

  // Handlers para atualizar o estado global reativamente
  const handleUsuarioSalvo = (nome) => {
    setUsuario(nome);
  };

  const handleRotinaSalva = (novaRotina) => {
    setRotina(novaRotina);
  };

  return (
    <div class="app-container">
      
      {/* Componente de Alertas e Notificações Periódicas */}
      <div class="full-width-column">
        <Alertas />
      </div>

      {/* Exibe o formulário de cadastro apenas se o usuário ainda não estiver salvo */}
      {!usuario ? (
        <div class="full-width-column">
          <CadastroUsuario onUsuarioSalvo={handleUsuarioSalvo} />
        </div>
      ) : (
        <div class="full-width-column card-section">
          <h2>Olá, {usuario}! Bem-vindo ao seu painel de gerenciamento.</h2>
        </div>
      )}

      {/* Grid inferior com formulário de entrada e exibição dos resultados */}
      <RegistroRotina onRotinaSalva={handleRotinaSalva} />
      
      <PainelIndicadores dataRotina={rotina} />

    </div>
  );
}

export default App;