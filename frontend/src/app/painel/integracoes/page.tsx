export default function PainelIntegracoesPage() {
  return (
    <div className="max-w-2xl mx-auto py-10 space-y-8">
      <h1 className="text-2xl font-bold mb-6">Integrações</h1>
      <div className="bg-gray-900 rounded-xl p-6 shadow-xl border border-gray-800 space-y-6">
        <section>
          <h2 className="font-semibold text-lg mb-2">APIs Conectadas</h2>
          <ul className="text-gray-400 text-sm space-y-1">
            <li>Slack <span className="text-green-400">Conectado</span></li>
            <li>Google Drive <span className="text-red-400">Desconectado</span></li>
          </ul>
          <button className="mt-4 bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-2 rounded-lg">Adicionar Integração</button>
        </section>
        <section>
          <h2 className="font-semibold text-lg mb-2">Webhooks</h2>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-lg">Gerenciar Webhooks</button>
        </section>
      </div>
    </div>
  );
}
