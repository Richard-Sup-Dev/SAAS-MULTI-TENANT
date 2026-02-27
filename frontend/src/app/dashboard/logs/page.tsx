"use client";
import { useState } from "react";
import { FaClipboardList, FaSearch, FaEye, FaHistory, FaInfoCircle, FaFileExport, FaTrashAlt, FaExclamationTriangle, FaCheckCircle } from "react-icons/fa";

type LogType = {
  id: string | number;
  usuario: string;
  acao: string;
  data: string;
  ip?: string;
  detalhes?: string;
  status: string;
};

export default function LogsDashboard() {
  const [logs, setLogs] = useState<LogType[]>([]);
    useEffect(() => {
      async function fetchLogs() {
        try {
          const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/log`, {
            headers: {
              Authorization: token ? `Bearer ${token}` : ''
            }
          });
          if (!res.ok) throw new Error('Erro ao buscar logs');
          const data = await res.json();
          // Adaptar para o formato esperado pelo frontend
          const logsAdapted = Array.isArray(data) ? data.map((l: any) => ({
            id: l.id,
            usuario: l.user?.name || l.userId || 'Desconhecido',
            acao: l.action,
            data: l.createdAt ? new Date(l.createdAt).toLocaleString('pt-BR') : '',
            ip: l.ip || '',
            detalhes: l.details || '',
            status: l.status || 'sucesso',
          })) : [];
          setLogs(logsAdapted);
        } catch (e) {
          setLogs([]);
        }
      }
      fetchLogs();
    }, []);
  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("");
  const [filtroUsuario, setFiltroUsuario] = useState("");
  const [filtroData, setFiltroData] = useState("");
  const [modalDetalhes, setModalDetalhes] = useState<{ open: boolean; log: LogType | null }>({ open: false, log: null });
  const [pagina, setPagina] = useState(1);
  const porPagina = 4;

  // Filtros avançados
  let logsFiltrados = logs.filter(l =>
    (l.usuario.toLowerCase().includes(busca.toLowerCase()) ||
      l.acao.toLowerCase().includes(busca.toLowerCase()) ||
      l.data.toLowerCase().includes(busca.toLowerCase()) ||
      l.ip.toLowerCase().includes(busca.toLowerCase())) &&
    (filtroStatus ? l.status === filtroStatus : true) &&
    (filtroUsuario ? l.usuario === filtroUsuario : true) &&
    (filtroData ? l.data.startsWith(filtroData) : true)
  );
  const totalPaginas = Math.ceil(logsFiltrados.length / porPagina);
  logsFiltrados = logsFiltrados.slice((pagina - 1) * porPagina, pagina * porPagina);

  // Usuários únicos para filtro
  const usuariosUnicos = Array.from(new Set(logs.map(l => l.usuario)));

  function handleExportar() {
    // Exportação real pode ser implementada aqui
    window.open(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/export/logs`, '_blank');
  }
  function handleLimpar() {
    setLogs([]);
  }

  return (
    <div className="w-full flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-5xl flex items-center justify-between mb-8 flex-wrap gap-4 mx-auto">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <FaClipboardList className="text-blue-400" /> Logs & Auditoria
          <a href="#" className="ml-2 text-gray-400 hover:text-blue-400" title="Saiba mais sobre logs e auditoria"><FaInfoCircle /></a>
        </h1>
        <div className="flex gap-2 flex-wrap">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-700 text-white font-semibold shadow hover:bg-purple-800 transition" onClick={handleExportar}><FaFileExport /> Exportar</button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-700 text-white font-semibold shadow hover:bg-red-800 transition" onClick={handleLimpar}><FaTrashAlt /> Limpar logs</button>
        </div>
      </div>
      {/* Filtros avançados */}
      <div className="w-full max-w-5xl flex flex-col md:flex-row gap-4 mb-6 mx-auto items-center justify-between">
        <div className="flex-1 flex gap-2">
          <div className="relative w-full max-w-xs">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              <FaSearch />
            </span>
            <input
              type="text"
              className="pl-10 pr-4 py-2 rounded-full bg-gray-800 border border-gray-700 text-gray-200 w-full shadow focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-150"
              placeholder="Buscar usuário, ação, IP..."
              value={busca}
              onChange={e => setBusca(e.target.value)}
              aria-label="Buscar log"
              title="Digite para filtrar logs"
            />
          </div>
          <select className="rounded-full bg-gray-800 border border-gray-700 text-gray-200 px-4 py-2" value={filtroStatus} onChange={e => setFiltroStatus(e.target.value)} aria-label="Filtrar por status">
            <option value="">Status</option>
            <option value="sucesso">Sucesso</option>
            <option value="erro">Erro</option>
          </select>
          <select className="rounded-full bg-gray-800 border border-gray-700 text-gray-200 px-4 py-2" value={filtroUsuario} onChange={e => setFiltroUsuario(e.target.value)} aria-label="Filtrar por usuário">
            <option value="">Usuário</option>
            {usuariosUnicos.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
          <input type="date" className="rounded-full bg-gray-800 border border-gray-700 text-gray-200 px-4 py-2" value={filtroData} onChange={e => setFiltroData(e.target.value)} aria-label="Filtrar por data" />
        </div>
        <div className="text-gray-400 text-sm mt-2 md:mt-0">{logs.length} logs no total | {logsFiltrados.length} exibidos</div>
      </div>
      <div className="w-full max-w-5xl bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-6 flex flex-col gap-4 items-center overflow-x-auto mx-auto">
        <table className="w-full min-w-[900px] text-left mb-4 table-fixed">
          <colgroup>
            <col style={{ width: '16%' }} />
            <col style={{ width: '22%' }} />
            <col style={{ width: '18%' }} />
            <col style={{ width: '18%' }} />
            <col style={{ width: '14%' }} />
            <col style={{ width: '12%' }} />
          </colgroup>
          <thead>
            <tr>
              <th className="py-2 px-3 text-gray-300 text-center">Usuário</th>
              <th className="py-2 px-3 text-gray-300 text-center">Ação</th>
              <th className="py-2 px-3 text-gray-300 text-center">Data/Hora</th>
              <th className="py-2 px-3 text-gray-300 text-center">IP</th>
              <th className="py-2 px-3 text-gray-300 text-center">Status</th>
              <th className="py-2 px-3 text-gray-300 text-center">Detalhes</th>
            </tr>
          </thead>
          <tbody>
            {logsFiltrados.map(log => (
              <tr key={log.id} className={`border-b border-gray-800 text-center align-middle hover:bg-gray-800 transition ${log.status === 'erro' ? 'bg-red-900/20' : ''}`}>
                <td className="py-2 px-3 text-gray-200 align-middle">{log.usuario}</td>
                <td className="py-2 px-3 text-gray-200 align-middle">
                  <span title={log.acao} className="flex items-center gap-1 justify-center">
                    {log.status === 'erro' && <FaExclamationTriangle className="text-red-400" title="Erro" />}
                    {log.status === 'sucesso' && <FaCheckCircle className="text-green-400" title="Sucesso" />}
                    {log.acao}
                  </span>
                </td>
                <td className="py-2 px-3 text-gray-200 align-middle whitespace-nowrap">{log.data}</td>
                <td className="py-2 px-3 text-gray-200 align-middle">{log.ip}</td>
                <td className="py-2 px-3 align-middle">
                  {log.status === 'erro' ? (
                    <span className="bg-red-700 text-white px-2 py-1 rounded text-xs font-semibold">Erro</span>
                  ) : (
                    <span className="bg-green-700 text-white px-2 py-1 rounded text-xs font-semibold">Sucesso</span>
                  )}
                </td>
                <td className="py-2 px-3 align-middle">
                  <button className="px-3 py-1 rounded bg-blue-700 text-white text-xs hover:bg-blue-800 transition flex items-center gap-1 mx-auto" onClick={() => setModalDetalhes({ open: true, log })}><FaEye /> Ver</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* Paginação */}
        {totalPaginas > 1 && (
          <div className="flex gap-2 mt-2">
            <button className="px-3 py-1 rounded bg-gray-700 text-white text-xs hover:bg-gray-800 transition" disabled={pagina === 1} onClick={() => setPagina(p => Math.max(1, p - 1))}>Anterior</button>
            <span className="text-gray-300 text-sm">Página {pagina} de {totalPaginas}</span>
            <button className="px-3 py-1 rounded bg-gray-700 text-white text-xs hover:bg-gray-800 transition" disabled={pagina === totalPaginas} onClick={() => setPagina(p => Math.min(totalPaginas, p + 1))}>Próxima</button>
          </div>
        )}
      </div>
      {/* Modal Detalhes */}
      {modalDetalhes.open && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
            <FaClipboardList className="text-5xl text-blue-400 mb-2" />
            <div className="font-bold text-lg text-white mb-2">Detalhes do Log</div>
            {modalDetalhes.log ? (
              <>
                <div className="w-full text-gray-300 text-sm flex flex-col gap-1">
                  <span><b>Usuário:</b> {modalDetalhes.log.usuario}</span>
                  <span><b>Ação:</b> {modalDetalhes.log.acao}</span>
                  <span><b>Data/Hora:</b> {modalDetalhes.log.data}</span>
                  <span><b>IP:</b> {modalDetalhes.log.ip}</span>
                  <span><b>Status:</b> {modalDetalhes.log.status === 'erro' ? 'Erro' : 'Sucesso'}</span>
                  <span><b>Detalhes:</b> {modalDetalhes.log.detalhes}</span>
                </div>
              </>
            ) : (
              <span className="text-gray-400 text-sm">Selecione um log para ver detalhes.</span>
            )}
            <button className="mt-4 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalDetalhes({ open: false, log: null })}>Fechar</button>
          </div>
        </div>
      )}
    </div>
  );
}
