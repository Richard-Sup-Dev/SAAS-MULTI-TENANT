export default function PainelSuportePage() {
  return (
    <div className="max-w-2xl mx-auto py-10 space-y-8">
      <h1 className="text-2xl font-bold mb-6">Suporte</h1>
      <div className="bg-gray-900 rounded-xl p-6 shadow-xl border border-gray-800 space-y-6">
        <section>
          <h2 className="font-semibold text-lg mb-2">Central de Ajuda</h2>
          <ul className="text-gray-400 text-sm space-y-1">
            <li><a href="#" className="text-blue-400 hover:underline">Como alterar minha senha?</a></li>
            <li><a href="#" className="text-blue-400 hover:underline">Como convidar membros?</a></li>
          </ul>
        </section>
        <section>
          <h2 className="font-semibold text-lg mb-2">Abrir Chamado</h2>
          <form className="space-y-3">
            <input type="text" placeholder="Assunto" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-200" />
            <textarea placeholder="Descreva seu problema..." className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-200" rows={4} />
            <button type="submit" className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2 rounded-lg shadow">Enviar</button>
          </form>
        </section>
      </div>
    </div>
  );
}
