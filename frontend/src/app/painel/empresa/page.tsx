export default function PainelEmpresaPage() {
  return (
    <div className="max-w-2xl mx-auto py-10">
      <h1 className="text-2xl font-bold mb-6">Minha Empresa</h1>
      <div className="bg-gray-900 rounded-xl p-6 shadow-xl border border-gray-800">
        <form className="space-y-5">
          <div>
            <label className="block text-gray-300 font-medium mb-1">Nome da Empresa</label>
            <input className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-200" defaultValue="SaaS PRO" />
          </div>
          <div>
            <label className="block text-gray-300 font-medium mb-1">CNPJ</label>
            <input className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-200" defaultValue="00.000.000/0001-00" />
          </div>
          <div>
            <label className="block text-gray-300 font-medium mb-1">E-mail de contato</label>
            <input className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-200" defaultValue="contato@saaspro.com" />
          </div>
          <button type="submit" className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2 rounded-lg shadow">Salvar Alterações</button>
        </form>
      </div>
    </div>
  );
}
