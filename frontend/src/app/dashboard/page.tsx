export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-purple-700 to-purple-500 rounded-xl p-6 shadow-lg text-white">
          <div className="text-lg font-semibold">Usuários</div>
          <div className="text-3xl font-bold mt-2">26K</div>
          <div className="text-xs opacity-80 mt-1">-12.4% ↓</div>
        </div>
        <div className="bg-gradient-to-br from-blue-600 to-blue-400 rounded-xl p-6 shadow-lg text-white">
          <div className="text-lg font-semibold">Receita</div>
          <div className="text-3xl font-bold mt-2">$6.200</div>
          <div className="text-xs opacity-80 mt-1">+40.9% ↑</div>
        </div>
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-300 rounded-xl p-6 shadow-lg text-gray-900">
          <div className="text-lg font-semibold">Conversão</div>
          <div className="text-3xl font-bold mt-2">2.49%</div>
          <div className="text-xs opacity-80 mt-1">+84.7% ↑</div>
        </div>
        <div className="bg-gradient-to-br from-pink-600 to-pink-400 rounded-xl p-6 shadow-lg text-white">
          <div className="text-lg font-semibold">Sessões</div>
          <div className="text-3xl font-bold mt-2">44K</div>
          <div className="text-xs opacity-80 mt-1">-23.6% ↓</div>
        </div>
      </div>
      <div className="bg-gray-900 rounded-2xl shadow-xl p-8 mt-6 min-h-[300px] text-gray-200 flex flex-col">
        <div className="font-bold text-lg mb-2">Tráfego</div>
        <div className="flex-1 flex items-center justify-center opacity-40 italic">[ Gráfico aqui ]</div>
      </div>
    </div>
  );
}
