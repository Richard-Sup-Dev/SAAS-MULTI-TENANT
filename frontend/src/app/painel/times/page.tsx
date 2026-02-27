export default function PainelTimesPage() {
  return (
    <div className="max-w-3xl mx-auto py-10 space-y-8">
      <h1 className="text-2xl font-bold mb-6">Times e Membros</h1>
      <div className="bg-gray-900 rounded-xl p-6 shadow-xl border border-gray-800 space-y-6">
        <section>
          <h2 className="font-semibold text-lg mb-2">Membros do Time</h2>
          <ul className="text-gray-400 text-sm space-y-2">
            <li>Richard Admin (admin) <span className="text-green-400">•</span></li>
            <li>Maria Usuária (membro)</li>
          </ul>
          <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-lg">Convidar Membro</button>
        </section>
        <section>
          <h2 className="font-semibold text-lg mb-2">Gerenciar Times</h2>
          <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-2 rounded-lg">Criar Novo Time</button>
        </section>
      </div>
    </div>
  );
}
