import React, { useState } from "react";

function RegistroRotina({ onRotinaSalva }) {
  const [inputs, setInputs] = useState({
    trabalho: "",
    lazer: "",
    sono: "",
    estresse: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Converte os dados coletados antes de armazenar
    const dadosFormatados = {
      trabalho: Number(inputs.trabalho) || 0,
      lazer: Number(inputs.lazer) || 0,
      sono: Number(inputs.sono) || 0,
      estresse: Number(inputs.estresse) || 0,
      dataRegistro: new Date().toLocaleDateString("pt-BR")
    };

    localStorage.setItem("rotina", JSON.stringify(dadosFormatados));
    onRotinaSalva(dadosFormatados);
    
    alert("Rotina diária registrada com sucesso!");
  };

  return (
    <section class="card-section">
      <h2>Registro Diário da Rotina</h2>
      <form onSubmit={handleSubmit}>
        
        <div class="form-group">
          <label htmlFor="trabalho">Horas Dedicadas ao Trabalho / Estudo:</label>
          <input
            id="trabalho"
            name="trabalho"
            type="number"
            min="0"
            max="24"
            placeholder="Ex: 8"
            value={inputs.trabalho}
            onChange={handleChange}
            required
          />
        </div>

        <div class="form-group">
          <label htmlFor="lazer">Horas Dedicadas ao Lazer / Descanso:</label>
          <input
            id="lazer"
            name="lazer"
            type="number"
            min="0"
            max="24"
            placeholder="Ex: 3"
            value={inputs.lazer}
            onChange={handleChange}
            required
          />
        </div>

        <div class="form-group">
          <label htmlFor="sono">Horas de Sono Noturno:</label>
          <input
            id="sono"
            name="sono"
            type="number"
            min="0"
            max="24"
            placeholder="Ex: 7"
            value={inputs.sono}
            onChange={handleChange}
            required
          />
        </div>

        <div class="form-group">
          <label htmlFor="estresse">Nível Percebido de Estresse (0 a 10):</label>
          <input
            id="estresse"
            name="estresse"
            type="number"
            min="0"
            max="10"
            placeholder="0 (Calmo) a 10 (Esgotado)"
            value={inputs.estresse}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Salvar Registro</button>
      </form>
    </section>
  );
}

export default RegistroRotina;