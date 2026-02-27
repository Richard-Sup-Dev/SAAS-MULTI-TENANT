"use client";
import { FaFileAlt, FaDownload, FaChartPie, FaChartLine, FaTimes } from "react-icons/fa";
import { useState } from "react";

type Relatorio = {
  id: string | number;
  nome: string;
  descricao: string;
  tipo: string;
  data: string;
  status: string;
  arquivo?: string;
  geradoPor?: string;
  resumo?: Record<string, any>;
  preview?: string;
};

export default function RelatoriosPage() {
  const [relatorios, setRelatorios] = useState<Relatorio[]>([]);
    // Buscar relatórios reais do backend
    React.useEffect(() => {
      async function fetchRelatorios() {
        try {
          const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
          // Usuários
          const resUser = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/differentials/reports/user-count`, {
            headers: { Authorization: token ? `Bearer ${token}` : '' }
          });
          // Tarefas
          const resTasks = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/differentials/reports/tasks-by-status`, {
            headers: { Authorization: token ? `Bearer ${token}` : '' }
          });
          const userCount = await resUser.json();
          const tasksStatus = await resTasks.json();
          const rels: Relatorio[] = [
            {
              id: 'user-count',
              nome: 'Relatório de Usuários',
              descricao: 'Resumo dos usuários cadastrados e ativos.',
              tipo: 'Usuários',
              data: new Date().toISOString().slice(0, 10),
              status: 'Gerado',
              resumo: { total: userCount.count },
              preview: `Usuários cadastrados: ${userCount.count}`
            },
            {
              id: 'tasks-status',
              nome: 'Relatório de Tarefas',
              descricao: 'Resumo das tarefas por status.',
              tipo: 'Tarefas',
              data: new Date().toISOString().slice(0, 10),
              status: 'Gerado',
              resumo: tasksStatus,
              preview: Object.entries(tasksStatus).map(([k, v]) => `${k}: ${v}`).join('\n')
            }
          ];
          setRelatorios(rels);
        } catch (e) {
          setRelatorios([]);
        }
      }
      fetchRelatorios();
    }, []);
  const [filtroTipo, setFiltroTipo] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("");
  const [filtroData, setFiltroData] = useState("");
  const [pagina, setPagina] = useState(1);
  const porPagina = 2;
  const [modalPreview, setModalPreview] = useState(null);

  const tipos = ["Usuários", "Equipes", "Projetos", "Workspaces"];
  const statusOpcoes = ["Gerado", "Processando", "Erro"];
  let filtrados = relatorios.filter(r => {
    let matchTipo = !filtroTipo || r.tipo === filtroTipo;
    let matchStatus = !filtroStatus || r.status === filtroStatus;
    let matchData = !filtroData || r.data === filtroData;
    return matchTipo && matchStatus && matchData;
  });
  const totalPaginas = Math.ceil(filtrados.length / porPagina);
  filtrados = filtrados.slice((pagina - 1) * porPagina, pagina * porPagina);

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold flex items-center gap-2 mb-8"><FaFileAlt className="text-yellow-400" /> Relatórios</h1>
      <div className="mb-6 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <select className="bg-gray-900 border border-gray-800 rounded-lg px-2 py-2 text-gray-200" value={filtroTipo} onChange={e => setFiltroTipo(e.target.value)}>
          <option value="">Todos tipos</option>
          {tipos.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select className="bg-gray-900 border border-gray-800 rounded-lg px-2 py-2 text-gray-200" value={filtroStatus} onChange={e => setFiltroStatus(e.target.value)}>
          <option value="">Todos status</option>
          {statusOpcoes.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <input type="date" className="bg-gray-900 border border-gray-800 rounded-lg px-2 py-2 text-gray-200" value={filtroData} onChange={e => setFiltroData(e.target.value)} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtrados.map(r => (
          <div key={r.id} className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-6 flex flex-col gap-2">
            <div className="flex items-center gap-2 mb-2">
              <FaFileAlt className="text-2xl text-yellow-400" />
              <span className="font-bold text-lg text-white">{r.nome}</span>
            </div>
            <div className="text-sm text-gray-400 mb-1">{r.descricao}</div>
            <div className="text-xs px-2 py-0.5 rounded bg-yellow-900/60 text-yellow-200 inline-block font-semibold mb-1">Tipo: {r.tipo}</div>
            <div className="text-xs px-2 py-0.5 rounded bg-gray-800/60 text-gray-300 inline-block font-semibold mb-1">Data: {r.data}</div>
            <div className={`text-xs px-2 py-0.5 rounded inline-block font-semibold mb-1 ${r.status === "Gerado" ? "bg-green-900/60 text-green-200" : r.status === "Erro" ? "bg-red-900/60 text-red-200" : "bg-blue-900/60 text-blue-200"}`}>Status: {r.status}</div>
            <div className="text-xs px-2 py-0.5 rounded bg-gray-900/60 text-gray-200 inline-block font-semibold mb-1">Gerado por: {r.geradoPor}</div>
            <div className="flex gap-2 mt-2">
              <button className="flex-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition flex items-center justify-center gap-2" aria-label="Visualizar" onClick={() => setModalPreview(r)}><FaChartPie /> Visualizar</button>
              <button className="flex-1 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold transition flex items-center justify-center gap-2" aria-label="Baixar"><FaDownload /> Baixar PDF</button>
              <button className="flex-1 py-2 rounded-lg bg-yellow-600 hover:bg-yellow-700 text-white font-bold transition flex items-center justify-center gap-2" aria-label="Exportar"><FaDownload /> Exportar CSV</button>
            </div>
            <div className="mt-2">
              <div className="font-bold text-xs text-gray-300 mb-1">Resumo:</div>
              <div className="flex gap-2">
                {Object.entries(r.resumo).map(([k, v]) => (
                  <div key={k} className="bg-gray-800 text-gray-200 rounded px-2 py-1 text-xs font-semibold">{k}: {v}</div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
          {totalPaginas > 1 && (
            <div className="flex justify-center items-center gap-2 mt-8">
              {Array.from({ length: totalPaginas }).map((_, i) => (
                <button
                  key={i}
                  className={`px-3 py-1 rounded-lg font-bold text-sm ${pagina === i + 1 ? 'bg-yellow-700 text-white' : 'bg-gray-800 text-gray-300'} transition`}
                  onClick={() => setPagina(i + 1)}
                  aria-label={`Ir para página ${i + 1}`}
                >{i + 1}</button>
              ))}
            </div>
          )}
          {/* Modal Preview Relatório */}
          {modalPreview && (
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
              <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
                <div className="flex items-center gap-2 mb-2">
                  <FaFileAlt className="text-2xl text-yellow-400" />
                  <span className="font-bold text-lg text-white">{modalPreview.nome}</span>
                </div>
                <div className="text-sm text-gray-400 mb-1">{modalPreview.descricao}</div>
                <div className="text-xs px-2 py-0.5 rounded bg-yellow-900/60 text-yellow-200 inline-block font-semibold mb-1">Tipo: {modalPreview.tipo}</div>
                <div className="text-xs px-2 py-0.5 rounded bg-gray-800/60 text-gray-300 inline-block font-semibold mb-1">Data: {modalPreview.data}</div>
                <div className={`text-xs px-2 py-0.5 rounded inline-block font-semibold mb-1 ${modalPreview.status === "Gerado" ? "bg-green-900/60 text-green-200" : modalPreview.status === "Erro" ? "bg-red-900/60 text-red-200" : "bg-blue-900/60 text-blue-200"}`}>Status: {modalPreview.status}</div>
                <div className="text-xs px-2 py-0.5 rounded bg-gray-900/60 text-gray-200 inline-block font-semibold mb-1">Gerado por: {modalPreview.geradoPor}</div>
                <div className="mt-2 w-full">
                  <div className="font-bold text-xs text-gray-300 mb-1">Preview:</div>
                  <pre className="bg-gray-800 text-gray-200 rounded p-2 text-xs whitespace-pre-wrap">{modalPreview.preview}</pre>
                </div>
                <button className="mt-4 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition flex items-center gap-2" onClick={() => setModalPreview(null)}><FaTimes /> Fechar</button>
              </div>
            </div>
          )}
    </div>
  );
}
