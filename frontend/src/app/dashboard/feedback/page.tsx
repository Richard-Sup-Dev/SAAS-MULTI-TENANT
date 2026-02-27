"use client";
import { FaCommentDots, FaStar, FaCheckCircle, FaTimesCircle, FaReply, FaDownload, FaUserSecret, FaSortAmountDown, FaSortAmountUp, FaTimes } from "react-icons/fa";
import { useState } from "react";

// Removido mocks. Feedbacks serão buscados do backend.
    data: "2026-02-02 09:10",
    status: "Aprovado",
    resposta: "Ficamos felizes que gostou!",
    anonimo: false
  },
];

export default function FeedbackPage() {
  const [feedbacks, setFeedbacks] = useState([]);
    // Busca feedbacks reais do backend
    React.useEffect(() => {
      async function fetchFeedbacks() {
        try {
          const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/feedback`, {
            headers: { Authorization: token ? `Bearer ${token}` : '' }
          });
          if (res.ok) {
            const data = await res.json();
            setFeedbacks(Array.isArray(data) ? data : []);
          } else {
            setFeedback('Erro ao buscar feedbacks');
          }
        } catch (err) {
          setFeedback('Erro ao buscar feedbacks');
        }
      }
      fetchFeedbacks();
    }, []);
  const [filtroStatus, setFiltroStatus] = useState("");
  const [filtroNota, setFiltroNota] = useState("");
  type Feedback = {
    id: number;
    usuario: string;
    comentario: string;
    nota: number;
    data: string;
    status: string;
    resposta: string;
    anonimo: boolean;
  };
  const [modalDetalhe, setModalDetalhe] = useState<Feedback | null>(null);
  const [modalResponder, setModalResponder] = useState<Feedback | null>(null);
  const [novoFeedback, setNovoFeedback] = useState({ usuario: "", comentario: "", nota: 5, anonimo: false });
  const [showForm, setShowForm] = useState(false);

  const statusOpcoes = ["Aprovado", "Pendente", "Rejeitado"];
  const notas = [5, 4, 3, 2, 1];
  const [filtroData, setFiltroData] = useState("");
  const [filtroUsuario, setFiltroUsuario] = useState("");
  const [ordenacao, setOrdenacao] = useState("desc");
  const [pagina, setPagina] = useState(1);
  const porPagina = 2;
  const [respostaAdmin, setRespostaAdmin] = useState("");
  const usuarios = Array.from(new Set(feedbacks.map(f => f.usuario)));
  let filtrados = feedbacks.filter(f => {
    let matchStatus = filtroStatus ? f.status === filtroStatus : true;
    let matchNota = filtroNota ? f.nota === Number(filtroNota) : true;
    let matchData = filtroData ? f.data.slice(0, 10) === filtroData : true;
    let matchUsuario = filtroUsuario ? f.usuario === filtroUsuario : true;
    return matchStatus && matchNota && matchData && matchUsuario;
  });
  filtrados = filtrados.sort((a, b) => ordenacao === "desc" ? b.data.localeCompare(a.data) : a.data.localeCompare(b.data));
  const totalPaginas = Math.ceil(filtrados.length / porPagina);
  filtrados = filtrados.slice((pagina - 1) * porPagina, pagina * porPagina);
  const badgeNaoRespondidos = feedbacks.filter(f => !f.resposta).length;
  const mediaNota = feedbacks.length ? (feedbacks.reduce((acc, f) => acc + f.nota, 0) / feedbacks.length).toFixed(1) : "-";
  function handleResponder(id) {
    setFeedbacks(fbs => fbs.map(f => f.id === id ? { ...f, resposta: respostaAdmin } : f));
    setRespostaAdmin("");
    setModalResponder(null);
  }
  function handleExportarCSV() {
    // Mock exportação CSV
    alert("Exportação CSV simulada!");
  }

  function handleNovoFeedback(e) {
    e.preventDefault();
    if (!novoFeedback.usuario || !novoFeedback.comentario) return;
    setFeedbacks(fbs => [
      {
        id: fbs.length + 1,
        ...novoFeedback,
        data: new Date().toISOString().slice(0, 16).replace("T", " "),
        status: "Pendente",
        resposta: "",
        anonimo: novoFeedback.anonimo || false
      },
      ...fbs
    ]);
    setNovoFeedback({ usuario: "", comentario: "", nota: 5, anonimo: false });
    setShowForm(false);
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <FaCommentDots className="text-yellow-400" /> Feedback
        {badgeNaoRespondidos > 0 && (
          <span className="ml-2 px-2 py-0.5 rounded-full bg-red-600 text-white text-xs font-bold animate-pulse">{badgeNaoRespondidos}</span>
        )}
      </h1>
      <div className="mb-6 flex flex-wrap gap-3 items-center justify-center w-full">
        <div className="flex flex-wrap gap-3 items-center justify-center w-full max-w-4xl">
          <select className="bg-gray-900 border border-gray-800 rounded-lg px-2 py-2 text-gray-200 min-w-[140px]" value={filtroStatus} onChange={e => setFiltroStatus(e.target.value)}>
            <option value="">Todos status</option>
            {statusOpcoes.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select className="bg-gray-900 border border-gray-800 rounded-lg px-2 py-2 text-gray-200 min-w-[140px]" value={filtroNota} onChange={e => setFiltroNota(e.target.value)}>
            <option value="">Todas notas</option>
            {notas.map(n => <option key={n} value={n}>{n} estrelas</option>)}
          </select>
          <input type="date" className="bg-gray-900 border border-gray-800 rounded-lg px-2 py-2 text-gray-200 min-w-[140px]" value={filtroData} onChange={e => setFiltroData(e.target.value)} />
          <select className="bg-gray-900 border border-gray-800 rounded-lg px-2 py-2 text-gray-200 min-w-[140px]" value={filtroUsuario} onChange={e => setFiltroUsuario(e.target.value)}>
            <option value="">Todos usuários</option>
            {usuarios.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
          <button className="px-3 py-2 rounded-lg bg-gray-800 text-gray-200 text-xs font-bold flex items-center gap-1 min-w-[110px]" onClick={() => setOrdenacao(o => o === "desc" ? "asc" : "desc")}>{ordenacao === "desc" ? <FaSortAmountDown /> : <FaSortAmountUp />} Ordenar</button>
          <button className="px-3 py-2 rounded-lg bg-yellow-600 text-white text-xs font-bold flex items-center gap-1 min-w-[110px]" onClick={handleExportarCSV}><FaDownload /> Exportar CSV</button>
          <button className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition min-w-[140px]" onClick={() => setShowForm(true)}>
            Enviar feedback
          </button>
        </div>
      </div>
      <div className="mb-6 flex gap-6 items-center">
        <div className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-gray-200 font-bold flex items-center gap-2">
          Média de nota: <span className="text-yellow-400">{mediaNota}</span>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-gray-200 font-bold flex items-center gap-2">
          Total de feedbacks: <span className="text-blue-400">{feedbacks.length}</span>
        </div>
      </div>
      {showForm && (
        <form className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-6 mb-8 flex flex-col gap-3 max-w-md" onSubmit={handleNovoFeedback}>
          <div className="flex gap-2 items-center mb-2">
            <input type="checkbox" checked={novoFeedback.anonimo || false} onChange={e => setNovoFeedback(f => ({ ...f, anonimo: e.target.checked, usuario: e.target.checked ? "Anônimo" : "" }))} id="anonimo" />
            <label htmlFor="anonimo" className="text-gray-300 flex items-center gap-1 cursor-pointer"><FaUserSecret /> Enviar como anônimo</label>
          </div>
          {!novoFeedback.anonimo && (
            <input type="text" className="bg-gray-800 border border-gray-700 rounded-lg px-2 py-2 text-gray-200" placeholder="Seu nome" value={novoFeedback.usuario} onChange={e => setNovoFeedback(f => ({ ...f, usuario: e.target.value }))} required />
          )}
          <textarea className="bg-gray-800 border border-gray-700 rounded-lg px-2 py-2 text-gray-200" placeholder="Seu feedback" value={novoFeedback.comentario} onChange={e => setNovoFeedback(f => ({ ...f, comentario: e.target.value }))} required />
          <div className="flex gap-2 items-center">
            <span className="text-gray-300">Nota:</span>
            {notas.map(n => (
              <button type="button" key={n} className={`text-xl ${novoFeedback.nota === n ? "text-yellow-400" : "text-gray-500"}`} onClick={() => setNovoFeedback(f => ({ ...f, nota: n }))}><FaStar /></button>
            ))}
          </div>
          <div className="flex gap-2 mt-2">
            <button type="submit" className="flex-1 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold transition">Enviar</button>
            <button type="button" className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-bold transition" onClick={() => setShowForm(false)}>Cancelar</button>
          </div>
        </form>
      )}
      <div className="flex flex-wrap justify-center gap-8">
        {filtrados.length === 0 && (
          <div className="w-full text-center text-gray-400 py-12">Nenhum feedback encontrado.</div>
        )}
        {filtrados.map(f => (
          <div key={f.id} className={`bg-gray-900 border border-gray-800 rounded-2xl shadow-xl p-6 flex flex-col gap-3 relative w-full max-w-md min-w-[280px] transition-all duration-300 hover:scale-[1.02]`}>
            <div className="flex items-center gap-3 mb-2">
              {/* Avatar mock */}
              <div className="w-10 h-10 rounded-full bg-blue-700 flex items-center justify-center text-white font-bold text-lg shadow-lg" title={f.anonimo ? 'Anônimo' : f.usuario} aria-label={f.anonimo ? 'Avatar anônimo' : `Avatar de ${f.usuario}`}>{f.anonimo ? <FaUserSecret /> : f.usuario[0]}</div>
              <span className="font-bold text-lg text-white">{f.usuario}</span>
              {f.anonimo && <FaUserSecret className="text-gray-400 ml-2" title="Anônimo" />}
              {(!f.resposta && f.status !== "Rejeitado") && <span className="ml-2 px-2 py-0.5 rounded-full bg-red-600 text-white text-xs font-bold animate-pulse" title="Não respondido">!</span>}
            </div>
            <div className="text-sm text-gray-400 mb-1">{f.comentario.length > 60 ? (<>
              {f.comentario.slice(0, 60)}... <button className="text-blue-400 underline" onClick={() => setModalDetalhe(f)} title="Ver mais detalhes">ver mais</button>
            </>) : f.comentario}</div>
            <div className="flex gap-1 mb-1" aria-label={`Nota: ${f.nota} estrelas`}>
              {Array.from({ length: f.nota }).map((_, i) => <FaStar key={i} className="text-yellow-400" title="Estrela" />)}
              {Array.from({ length: 5 - f.nota }).map((_, i) => <FaStar key={i} className="text-gray-700" title="Estrela apagada" />)}
            </div>
            <div className="text-xs px-2 py-0.5 rounded bg-gray-800/60 text-gray-300 inline-block font-semibold mb-1">Data: {f.data}</div>
            <div className={`text-xs px-2 py-0.5 rounded inline-block font-semibold mb-1 flex items-center gap-1 ${f.status === "Aprovado" ? "bg-green-900/80 text-green-200" : f.status === "Rejeitado" ? "bg-red-900/80 text-red-200" : "bg-yellow-900/80 text-yellow-200"}`}>{f.status === "Aprovado" ? <FaCheckCircle className="inline mr-1" title="Aprovado" /> : f.status === "Rejeitado" ? <FaTimesCircle className="inline mr-1" title="Rejeitado" /> : null} {f.status}</div>
            <div className="flex gap-2 mt-2">
              <button className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-bold transition flex items-center justify-center gap-2 min-w-[120px]" aria-label="Detalhes" title="Ver detalhes do feedback" onClick={() => setModalDetalhe(f)}>
                Detalhes
              </button>
              <button className="flex-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition flex items-center justify-center gap-2 min-w-[120px]" aria-label="Responder" title="Responder feedback" onClick={() => { setModalResponder(f); setRespostaAdmin(f.resposta || ""); }}>
                <FaReply /> Responder
              </button>
            </div>
            {f.resposta && (
              <div className="mt-2 bg-gray-800 border-l-4 border-blue-600 rounded px-3 py-2 text-xs text-blue-200">
                <span className="font-bold">Resposta do admin:</span> {f.resposta}
              </div>
            )}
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
      {/* Modal Detalhe Feedback */}
      {modalDetalhe && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
            <div className="flex items-center gap-2 mb-2">
              <FaCommentDots className="text-yellow-400 text-xl" />
              <span className="font-bold text-lg text-white">{modalDetalhe.usuario}</span>
              {modalDetalhe.anonimo && <FaUserSecret className="text-gray-400 ml-2" title="Anônimo" />}
            </div>
            <div className="text-sm text-gray-400 mb-1">{modalDetalhe.comentario}</div>
            <div className="flex gap-1 mb-1">
              {Array.from({ length: modalDetalhe.nota }).map((_, i) => <FaStar key={i} className="text-yellow-400" />)}
              {Array.from({ length: 5 - modalDetalhe.nota }).map((_, i) => <FaStar key={i} className="text-gray-700" />)}
            </div>
            <div className="text-xs px-2 py-0.5 rounded bg-gray-800/60 text-gray-300 inline-block font-semibold mb-1">Data: {modalDetalhe.data}</div>
            <div className={`text-xs px-2 py-0.5 rounded inline-block font-semibold mb-1 ${modalDetalhe.status === "Aprovado" ? "bg-green-900/60 text-green-200" : modalDetalhe.status === "Rejeitado" ? "bg-red-900/60 text-red-200" : "bg-yellow-900/60 text-yellow-200"}`}>{modalDetalhe.status === "Aprovado" ? <FaCheckCircle className="inline mr-1" /> : modalDetalhe.status === "Rejeitado" ? <FaTimesCircle className="inline mr-1" /> : null} {modalDetalhe.status}</div>
            {modalDetalhe.resposta && (
              <div className="mt-2 bg-gray-800 border-l-4 border-blue-600 rounded px-3 py-2 text-xs text-blue-200">
                <span className="font-bold">Resposta do admin:</span> {modalDetalhe.resposta}
              </div>
            )}
            <button className="mt-4 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition flex items-center gap-2" onClick={() => setModalDetalhe(null)}><FaTimes /> Fechar</button>
          </div>
        </div>
      )}
      {/* Modal Resposta Admin */}
      {modalResponder && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
            <div className="flex items-center gap-2 mb-2">
              <FaReply className="text-blue-400 text-xl" />
              <span className="font-bold text-lg text-white">Responder feedback</span>
            </div>
            <div className="text-sm text-gray-400 mb-1">{modalResponder.comentario}</div>
            <textarea className="bg-gray-800 border border-gray-700 rounded-lg px-2 py-2 text-gray-200 w-full" placeholder="Resposta do admin" value={respostaAdmin} onChange={e => setRespostaAdmin(e.target.value)} />
            <div className="flex gap-2 mt-2">
              <button className="flex-1 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold transition" onClick={() => handleResponder(modalResponder.id)}>Salvar resposta</button>
              <button className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-bold transition" onClick={() => setModalResponder(null)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
