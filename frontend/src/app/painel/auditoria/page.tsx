export default function PainelAuditoriaPage() {
  return (
    <div className="max-w-2xl mx-auto py-10 space-y-8">
      <h1 className="text-2xl font-bold mb-6">Auditoria</h1>
      <div className="bg-gray-900 rounded-xl p-6 shadow-xl border border-gray-800 space-y-6">
        <section>
          <h2 className="font-semibold text-lg mb-2">Histórico de Ações</h2>
          <ul className="text-gray-400 text-sm space-y-1">
            <li>05/02/2026 14:22 - Login realizado</li>
            <li>05/02/2026 13:10 - Plano alterado para PRO</li>
            <li>04/02/2026 18:45 - Usuário Maria adicionado ao time</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
