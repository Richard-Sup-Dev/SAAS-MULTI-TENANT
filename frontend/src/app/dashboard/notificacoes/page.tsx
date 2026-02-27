"use client";
import { FaBell, FaCheckCircle, FaTimesCircle, FaInfoCircle, FaEnvelopeOpen, FaEnvelope, FaExclamationTriangle, FaTimes } from "react-icons/fa";
import { useState } from "react";

type Notificacao = {
  id: string | number;
  titulo: string;
  mensagem: string;
  tipo: string;
  data: string;
  lida: boolean;
};

export default function NotificacoesPage() {
  const [notificacoes, setNotificacoes] = useState<Notificacao[]>([]);
    // Buscar notificações reais do backend
    React.useEffect(() => {
      async function fetchNotificacoes() {
        try {
          const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/differentials/notifications`, {
            headers: {
              Authorization: token ? `Bearer ${token}` : ''
            }
          });
          if (!res.ok) throw new Error('Erro ao buscar notificações');
          const data = await res.json();
          // Adaptar para o formato esperado pelo frontend
          const notificacoesAdapted = Array.isArray(data) ? data.map((n: any) => ({
            id: n.id,
            titulo: n.title || n.titulo || 'Notificação',
            mensagem: n.message || n.mensagem || '',
            tipo: n.type || 'info',
            data: n.createdAt ? new Date(n.createdAt).toLocaleString('pt-BR') : '',
            lida: !!n.read || false,
          })) : [];
          setNotificacoes(notificacoesAdapted);
        } catch (e) {
          setNotificacoes([]);
        }
      }
      fetchNotificacoes();
    }, []);
  const [filtroTipo, setFiltroTipo] = useState("");
  const [filtroLida, setFiltroLida] = useState("");
  const [pagina, setPagina] = useState(1);
  const porPagina = 2;
  const [modalDetalhe, setModalDetalhe] = useState<Notificacao | null>(null);
  const [selecionadas, setSelecionadas] = useState<number[]>([]);

  const tipos = ["info", "success", "error", "warning"];
  let filtrados = notificacoes.filter(n => {
    let matchTipo = !filtroTipo || n.tipo === filtroTipo;
    let matchLida = filtroLida === "" || (filtroLida === "lidas" ? n.lida : !n.lida);
    return matchTipo && matchLida;
  });
  const totalPaginas = Math.ceil(filtrados.length / porPagina);
  filtrados = filtrados.slice((pagina - 1) * porPagina, pagina * porPagina);
  const badgeNaoLidas = notificacoes.filter(n => !n.lida).length;
  function selecionar(id) {
    setSelecionadas(sel => sel.includes(id) ? sel.filter(s => s !== id) : [...sel, id]);
  }
  function selecionarTodos() {
    setSelecionadas(filtrados.map(n => n.id));
  }
  function desmarcarTodos() {
    setSelecionadas([]);
  }
  function marcarLoteComoLida() {
    setNotificacoes(nots => nots.map(n => selecionadas.includes(n.id) ? { ...n, lida: true } : n));
    setSelecionadas([]);
  }
  function removerLote() {
    setNotificacoes(nots => nots.filter(n => !selecionadas.includes(n.id)));
    setSelecionadas([]);
  }

  function marcarComoLida(id) {
    setNotificacoes(nots => nots.map(n => n.id === id ? { ...n, lida: true } : n));
  }

  function removerNotificacao(id) {
    setNotificacoes(nots => nots.filter(n => n.id !== id));
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <FaBell className="text-yellow-400" /> Notificações
        {badgeNaoLidas > 0 && (
          <span className="ml-2 px-2 py-0.5 rounded-full bg-red-600 text-white text-xs font-bold animate-pulse">{badgeNaoLidas}</span>
        )}
      </h1>
      <div className="mb-6 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <select className="bg-gray-900 border border-gray-800 rounded-lg px-2 py-2 text-gray-200" value={filtroTipo} onChange={e => setFiltroTipo(e.target.value)}>
          <option value="">Todos tipos</option>
          {tipos.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
        </select>
        <select className="bg-gray-900 border border-gray-800 rounded-lg px-2 py-2 text-gray-200" value={filtroLida} onChange={e => setFiltroLida(e.target.value)}>
          <option value="">Todas</option>
          <option value="lidas">Lidas</option>
          <option value="nao-lidas">Não lidas</option>
        </select>
        <div className="flex gap-2">
          <button className="px-3 py-1 rounded-lg bg-gray-800 text-gray-200 text-xs font-bold" onClick={selecionarTodos}>Selecionar todos</button>
          <button className="px-3 py-1 rounded-lg bg-gray-800 text-gray-200 text-xs font-bold" onClick={desmarcarTodos}>Desmarcar todos</button>
        </div>
        {selecionadas.length > 0 && (
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-bold" onClick={marcarLoteComoLida}>Marcar como lida</button>
            <button className="px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-bold" onClick={removerLote}>Remover</button>
          </div>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtrados.length === 0 && (
          <div className="col-span-2 text-center text-gray-400 py-12">Nenhuma notificação encontrada.</div>
        )}
        {filtrados.map(n => (
          <div key={n.id} className={`bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-6 flex flex-col gap-2 relative ${n.lida ? "opacity-60" : ""}` + (selecionadas.includes(n.id) ? " ring-2 ring-yellow-400" : "")}>
            <div className="absolute top-3 right-3">
              <input type="checkbox" checked={selecionadas.includes(n.id)} onChange={() => selecionar(n.id)} aria-label="Selecionar notificação" className="w-5 h-5 accent-yellow-400" />
            </div>
            <div className="flex items-center gap-2 mb-2">
              {n.tipo === "info" && <FaInfoCircle className="text-blue-400 text-xl" />}
              {n.tipo === "success" && <FaCheckCircle className="text-green-400 text-xl" />}
              {n.tipo === "error" && <FaTimesCircle className="text-red-400 text-xl" />}
              {n.tipo === "warning" && <FaExclamationTriangle className="text-yellow-400 text-xl" />}
              <span className="font-bold text-lg text-white">{n.titulo}</span>
            </div>
            <div className="text-sm text-gray-400 mb-1">{n.mensagem.length > 60 ? (<>
              {n.mensagem.slice(0, 60)}... <button className="text-blue-400 underline" onClick={() => setModalDetalhe(n)}>ver mais</button>
            </>) : n.mensagem}</div>
            <div className="text-xs px-2 py-0.5 rounded bg-gray-800/60 text-gray-300 inline-block font-semibold mb-1">Data: {n.data}</div>
            <div className={`text-xs px-2 py-0.5 rounded inline-block font-semibold mb-1 ${n.lida ? "bg-green-900/60 text-green-200" : "bg-yellow-900/60 text-yellow-200"}`}>{n.lida ? <FaEnvelopeOpen className="inline mr-1" /> : <FaEnvelope className="inline mr-1" />} {n.lida ? "Lida" : "Não lida"}</div>
            <div className="flex gap-2 mt-2">
              {!n.lida && (
                <button className="flex-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition flex items-center justify-center gap-2" aria-label="Marcar como lida" onClick={() => marcarComoLida(n.id)}>
                  Marcar como lida
                </button>
              )}
              <button className="flex-1 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold transition flex items-center justify-center gap-2" aria-label="Remover" onClick={() => removerNotificacao(n.id)}>
                Remover
              </button>
              <button className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-bold transition flex items-center justify-center gap-2" aria-label="Detalhes" onClick={() => setModalDetalhe(n)}>
                Detalhes
              </button>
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
      {/* Modal Detalhe Notificação */}
      {modalDetalhe && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
            <div className="flex items-center gap-2 mb-2">
              {modalDetalhe.tipo === "info" && <FaInfoCircle className="text-blue-400 text-xl" />}
              {modalDetalhe.tipo === "success" && <FaCheckCircle className="text-green-400 text-xl" />}
              {modalDetalhe.tipo === "error" && <FaTimesCircle className="text-red-400 text-xl" />}
              {modalDetalhe.tipo === "warning" && <FaExclamationTriangle className="text-yellow-400 text-xl" />}
              <span className="font-bold text-lg text-white">{modalDetalhe.titulo}</span>
            </div>
            <div className="text-sm text-gray-400 mb-1">{modalDetalhe.mensagem}</div>
            <div className="text-xs px-2 py-0.5 rounded bg-gray-800/60 text-gray-300 inline-block font-semibold mb-1">Data: {modalDetalhe.data}</div>
            <div className={`text-xs px-2 py-0.5 rounded inline-block font-semibold mb-1 ${modalDetalhe.lida ? "bg-green-900/60 text-green-200" : "bg-yellow-900/60 text-yellow-200"}`}>{modalDetalhe.lida ? <FaEnvelopeOpen className="inline mr-1" /> : <FaEnvelope className="inline mr-1" />} {modalDetalhe.lida ? "Lida" : "Não lida"}</div>
            <button className="mt-4 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition flex items-center gap-2" onClick={() => setModalDetalhe(null)}><FaTimes /> Fechar</button>
          </div>
        </div>
      )}
    </div>
  );
}
