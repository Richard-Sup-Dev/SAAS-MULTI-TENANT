import React from 'react';

export default function GlobalError({ error }: { error: Error }) {
  return (
    <div style={{ color: 'red', padding: 24, textAlign: 'center' }}>
      <h2>Ocorreu um erro inesperado</h2>
      <pre>{error.message}</pre>
      <p>Tente novamente ou contate o suporte.</p>
    </div>
  );
}
