export default function PainelPerfilPage() {
  return (
    <div className="max-w-2xl mx-auto py-10">
      <h1 className="text-2xl font-bold mb-6">Configurações de Usuário</h1>
      <div className="bg-gray-900 rounded-xl p-6 shadow-xl border border-gray-800">
        <form className="space-y-5">
          <div>
            <label className="block text-gray-300 font-medium mb-1">Nome</label>
            <input className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-200" defaultValue="Richard Admin" />
          </div>
          <div>
            <label className="block text-gray-300 font-medium mb-1">E-mail</label>
            <input className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-200" defaultValue="richard@email.com" />
          </div>
          <div>
            <label className="block text-gray-300 font-medium mb-1">Nova senha</label>
            <input type="password" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-200" />
          </div>
          <button type="submit" className="mt-4 bg-purple-600 hover:bg-purple-700 text-white font-bold px-6 py-2 rounded-lg shadow">Salvar Alterações</button>
        </form>
      </div>
    </div>
  );
}
