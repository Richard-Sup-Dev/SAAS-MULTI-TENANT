export default function PainelPlanosPage() {
  return (
    <div className="max-w-2xl mx-auto py-10 space-y-8">
      <h1 className="text-2xl font-bold mb-6">Planos & Billing</h1>
      <div className="bg-gray-900 rounded-xl p-6 shadow-xl border border-gray-800 space-y-6">
        <section>
          <h2 className="font-semibold text-lg mb-2">Plano Atual</h2>
          <div className="bg-blue-800 text-white rounded-lg px-4 py-2 font-bold inline-block mb-2">PRO</div>
          <p className="text-gray-400">Recursos premium ativos. Próxima cobrança: 05/03/2026</p>
        </section>
        <section>
          <h2 className="font-semibold text-lg mb-2">Histórico de Pagamentos</h2>
          <ul className="text-gray-400 text-sm space-y-1">
            <li>05/02/2026 - R$ 99,00 - Pago</li>
            <li>05/01/2026 - R$ 99,00 - Pago</li>
          </ul>
        </section>
        <section>
          <h2 className="font-semibold text-lg mb-2">Upgrade/Downgrade</h2>
          <button className="bg-green-600 hover:bg-green-700 text-white font-bold px-4 py-2 rounded-lg">Alterar Plano</button>
        </section>
      </div>
    </div>
  );
}
