export default function PainelSegurancaPage() {
  return (
    <div className="max-w-2xl mx-auto py-10 space-y-8">
      <h1 className="text-2xl font-bold mb-6">Segurança</h1>
      <div className="bg-gray-900 rounded-xl p-6 shadow-xl border border-gray-800 space-y-6">
        <section>
          <h2 className="font-semibold text-lg mb-2">Alterar Senha</h2>
          <form className="space-y-3">
            <input type="password" placeholder="Senha atual" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-200" />
            <input type="password" placeholder="Nova senha" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-200" />
            <input type="password" placeholder="Confirmar nova senha" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-200" />
            <button type="submit" className="mt-2 bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-2 rounded-lg shadow">Alterar Senha</button>
          </form>
        </section>
        <section>
          <h2 className="font-semibold text-lg mb-2">Autenticação em Duas Etapas (2FA)</h2>
          <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-6 py-2 rounded-lg shadow">Ativar 2FA</button>
        </section>
        <section>
          <h2 className="font-semibold text-lg mb-2">Sessões Ativas</h2>
          <ul className="text-gray-400 text-sm space-y-1">
            <li>Chrome - São Paulo, Brasil (agora) <span className="text-green-400">•</span></li>
            <li>Mobile - Rio de Janeiro, Brasil (há 2h)</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
