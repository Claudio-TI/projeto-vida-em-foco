import React, { useState } from "react";

function CadastroUsuario({ onUsuarioSalvo }) {
  const [nome, setNome] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nome.trim()) return;

    localStorage.setItem("usuario", nome);
    onUsuarioSalvo(nome);
  };

  return (
    <section class="card-section">
      <h2>Cadastro de Usuário</h2>
      <form onSubmit={handleSubmit}>
        <div class="form-group">
          <label htmlFor="input-nome">Nome Completo:</label>
          <input
            id="input-nome"
            type="text"
            placeholder="Digite seu nome para iniciar o monitoramento"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>
        <button type="submit">Iniciar Monitoramento</button>
      </form>
    </section>
  );
}

export default CadastroUsuario;