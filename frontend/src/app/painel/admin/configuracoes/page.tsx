export default function PainelAdminConfigPage() {
  return (
    <div className="max-w-3xl mx-auto py-10">
      <h1 className="text-2xl font-bold mb-6">Configurações de Administração</h1>
      <div className="bg-gray-900 rounded-xl p-6 shadow-xl border border-gray-800 space-y-6">
        <section>
          <h2 className="font-semibold text-lg mb-2">Gestão de Usuários</h2>
          <p className="text-gray-400 mb-2">Adicione, remova ou edite usuários do sistema.</p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-lg">Gerenciar Usuários</button>
        </section>
        <section>
          <h2 className="font-semibold text-lg mb-2">Planos & Assinaturas</h2>
          <p className="text-gray-400 mb-2">Gerencie planos, upgrades e billing.</p>
          <button className="bg-green-600 hover:bg-green-700 text-white font-bold px-4 py-2 rounded-lg">Gerenciar Planos</button>
        </section>
        <section>
          <h2 className="font-semibold text-lg mb-2">Integrações & Webhooks</h2>
          <p className="text-gray-400 mb-2">Configure integrações com APIs externas e webhooks.</p>
          <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-2 rounded-lg">Configurar Integrações</button>
        </section>
        <section>
          <h2 className="font-semibold text-lg mb-2">Logs & Auditoria</h2>
          <p className="text-gray-400 mb-2">Acompanhe atividades e auditoria do sistema.</p>
          <button className="bg-yellow-600 hover:bg-yellow-700 text-white font-bold px-4 py-2 rounded-lg">Ver Logs</button>
        </section>
      </div>
    </div>
  );
}
