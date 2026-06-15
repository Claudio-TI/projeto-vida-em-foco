import React from "react";

function PainelIndicadores({ dataRotina }) {
  if (!dataRotina) {
    return (
      <section class="card-section">
        <h2>Painel de Indicadores</h2>
        <p class="text-muted">Nenhum dado registrado para o dia de hoje. Preencha o formulário ao lado.</p>
      </section>
    );
  }

  // Lógica simples de triagem de indicadores de sobrecarga
  const limiteTrabalho = dataRotina.trabalho > 9;
  const privacaoSono = dataRotina.sono < 6;
  const estresseCritico = dataRotina.estresse >= 7;

  return (
    <section class="card-section">
      <h2>Painel de Indicadores Semanais</h2>
      <p>Última atualização em: <strong>{dataRotina.dataRegistro}</strong></p>

      <div class="metrics-display">
        <div class="metric-item">
          <span>Trabalho</span>
          <strong>{dataRotina.trabalho}h</strong>
        </div>
        <div class="metric-item">
          <span>Lazer</span>
          <strong>{dataRotina.lazer}h</strong>
        </div>
        <div class="metric-item">
          <span>Sono</span>
          <strong>{dataRotina.sono}h</strong>
        </div>
        <div class="metric-item">
          <span>Nível de Estresse</span>
          <strong>{dataRotina.estresse}/10</strong>
        </div>
      </div>

      {/* Seção de Diagnósticos Auxiliares e Alertas */}
      <div style={{ marginTop: "1.5rem" }}>
        {limiteTrabalho && (
          <div class="alert-box" style={{ backgroundColor: "#f8d7da", borderColor: "#f5c6cb", color: "#721c24" }}>
            ⚠️ <strong>Alerta de Carga Horária:</strong> Você trabalhou mais de 9 horas hoje. Considere encerrar o expediente para evitar esgotamento psicológico.
          </div>
        )}
        {privacaoSono && (
          <div class="alert-box">
            💤 <strong>Atenção ao Sono:</strong> Seu registro acusa menos de 6 horas de sono. Dormir pouco afeta diretamente a regulação do estresse.
          </div>
        )}
        {estresseCritico && (
          <div class="alert-box" style={{ backgroundColor: "#f8d7da", borderColor: "#f5c6cb", color: "#721c24" }}>
            🚨 <strong>Indicador Crítico:</strong> Seu estresse está muito elevado. Recomendamos aplicar técnicas de respiração e fazer pausas imediatamente.
          </div>
        )}
        {!limiteTrabalho && !privacaoSono && !estresseCritico && (
          <div class="alert-box" style={{ backgroundColor: "#d4edda", borderColor: "#c3e6cb", color: "#155724" }}>
            ✅ <strong>Excelente equilíbrio!</strong> Suas métricas de tempo e estresse estão dentro de zonas saudáveis hoje.
          </div>
        )}
      </div>
    </section>
  );
}

export default PainelIndicadores;