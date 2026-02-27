import React from 'react';

export default function Onboarding() {
  return (
    <main style={{ maxWidth: 600, margin: '2rem auto', padding: 24 }}>
      <h1>Seja bem-vindo!</h1>
      <ol>
        <li>Comece cadastrando sua empresa e os usuários da equipe.</li>
        <li>Defina os planos e permissões conforme a necessidade do seu negócio.</li>
        <li>Inclua clientes e organize as tarefas do dia a dia.</li>
        <li>Acompanhe tudo pelo dashboard de métricas.</li>
        <li>Se precisar integrar com outros sistemas, confira a documentação da API.</li>
      </ol>
      <p>Qualquer dúvida, estamos à disposição para ajudar. Bom trabalho!</p>
    </main>
  );
}
