'use client';
import { useState } from 'react';

export default function PainelNotificacoesPage() {
  const [preferences, setPreferences] = useState({ email: true, push: false });
  const [alerts, setAlerts] = useState([
    'Nova tarefa atribuída a você.',
    'Seu plano foi renovado.'
  ]);
  const [showAll, setShowAll] = useState(false);

  const handlePrefChange = (key: 'email' | 'push') => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleClearAlerts = () => setAlerts([]);

  const visibleAlerts = showAll ? alerts : alerts.slice(0, 5);

  return (
    <div className="max-w-2xl mx-auto py-10 space-y-8">
      <h1 className="text-2xl font-bold mb-6">Notificações</h1>
      <div className="bg-gray-900 rounded-xl p-6 shadow-xl border border-gray-800 space-y-6">
        <section>
          <h2 className="font-semibold text-lg mb-2">Preferências de Notificação</h2>
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                className="accent-purple-500 transition-all duration-150 focus:ring-2 focus:ring-purple-400"
                checked={preferences.email}
                onChange={() => handlePrefChange('email')}
              />
              <span className="text-base">E-mail</span>
              <span className={`ml-1 transition-opacity duration-200 ${preferences.email ? 'opacity-100 text-purple-400' : 'opacity-0'}`}>✓</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                className="accent-purple-500 transition-all duration-150 focus:ring-2 focus:ring-purple-400"
                checked={preferences.push}
                onChange={() => handlePrefChange('push')}
              />
              <span className="text-base">Push</span>
              <span className={`ml-1 transition-opacity duration-200 ${preferences.push ? 'opacity-100 text-purple-400' : 'opacity-0'}`}>✓</span>
            </label>
          </div>
        </section>
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-semibold text-lg">Alertas Recentes</h2>
            <div className="flex gap-2">
              <button
                className="text-xs px-3 py-1 rounded bg-gray-800 text-gray-300 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400"
                onClick={handleClearAlerts}
                disabled={alerts.length === 0}
                aria-disabled={alerts.length === 0}
              >
                Limpar alertas
              </button>
              {alerts.length > 5 && (
                <button
                  className="text-xs px-3 py-1 rounded bg-gray-800 text-gray-300 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  onClick={() => setShowAll(v => !v)}
                >
                  {showAll ? 'Ver menos' : 'Ver todos'}
                </button>
              )}
            </div>
          </div>
          {alerts.length === 0 ? (
            <div className="text-gray-500 text-sm italic">Nenhum alerta recente.</div>
          ) : (
            <ul className="text-gray-400 text-sm space-y-1 max-h-40 overflow-y-auto">
              {visibleAlerts.map((alert, idx) => (
                <li key={idx}>{alert}</li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
