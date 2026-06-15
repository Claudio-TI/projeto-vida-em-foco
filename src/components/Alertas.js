import React, { useEffect, useState } from "react";

function Alertas() {
  const [mensagem, setMensagem] = useState("Monitor de pausas ativado. Você receberá um lembrete em breve.");

  useEffect(() => {
    // Dispara um alerta nativo do navegador a cada 45 minutos (2700000 ms) para sugerir pausas de ergonomia
    const intervaloPausa = setInterval(() => {
      const alertaMensagem = "Hora de fazer uma pausa! Levante-se, estique as pernas e beba um copo d'água.";
      setMensagem(alertaMensagem);
      alert(alertaMensagem);
    }, 2700000);

    // Função de limpeza (cleanup) para evitar vazamento de memória
    return () => clearInterval(intervaloPausa);
  }, []);

  return (
    <div class="card-section" style={{ borderLeft: "4px solid #f39c12" }}>
      <h2>Status dos Alertas Ativos</h2>
      <p>⏱️ {mensagem}</p>
    </div>
  );
}

export default Alertas;