export default function PainelPreferenciasPage() {
  return (
    <div className="max-w-2xl mx-auto py-10 space-y-8">
      <h1 className="text-2xl font-bold mb-6">Preferências</h1>
      <div className="bg-gray-900 rounded-xl p-6 shadow-xl border border-gray-800 space-y-6">
        <section>
          <h2 className="font-semibold text-lg mb-2">Tema</h2>
          <div className="flex gap-4">
            <button className="bg-gray-800 text-gray-200 px-4 py-2 rounded-lg border border-gray-700">Escuro</button>
            <button className="bg-white text-gray-900 px-4 py-2 rounded-lg border border-gray-300">Claro</button>
          </div>
        </section>
        <section>
          <h2 className="font-semibold text-lg mb-2">Idioma</h2>
          <select className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-200">
            <option>Português (Brasil)</option>
            <option>English (US)</option>
          </select>
        </section>
        <section>
          <h2 className="font-semibold text-lg mb-2">Acessibilidade</h2>
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-purple-500" /> Alto contraste
          </label>
        </section>
      </div>
    </div>
  );
}
