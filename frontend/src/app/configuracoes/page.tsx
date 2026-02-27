import React from 'react';

export default function ConfiguracoesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-800 flex flex-col items-center justify-center p-8">
      <h1 className="text-3xl font-bold text-white mb-6">Configurações</h1>
      <div className="bg-gray-900 rounded-lg shadow-lg p-6 w-full max-w-xl">
        <p className="text-gray-300">Aqui você poderá ajustar as configurações do sistema, preferências de usuário e integrações.</p>
      </div>
    </main>
  );
}
