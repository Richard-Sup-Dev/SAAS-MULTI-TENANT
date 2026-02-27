"use client";
import { useState } from "react";
import { FaSearch, FaFileExport, FaInfoCircle } from "react-icons/fa";
import { FaLink, FaTrashAlt, FaEdit, FaEye, FaPlus, FaCheckCircle, FaTimesCircle } from "react-icons/fa";

// Removido mocks. Webhooks serão buscados do backend.

export default function WebhooksPage() {
  const [webhooks, setWebhooks] = useState([]);
    // Busca webhooks reais do backend
    React.useEffect(() => {
      async function fetchWebhooks() {
        try {
          const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/differentials/webhooks`, {
            headers: { Authorization: token ? `Bearer ${token}` : '' }
          });
          if (res.ok) {
            const data = await res.json();
            setWebhooks(Array.isArray(data) ? data : []);
          } else {
            setFeedback('Erro ao buscar webhooks');
          }
        } catch (err) {
          setFeedback('Erro ao buscar webhooks');
        }
      }
      fetchWebhooks();
    }, []);
  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("");
  const [modalHistorico, setModalHistorico] = useState(null);
  const [testandoId, setTestandoId] = useState(null);
  const [resultadoTeste, setResultadoTeste] = useState("");
  const [modalNovo, setModalNovo] = useState(false);
  const [modalEditar, setModalEditar] = useState(null);
  const [modalExcluir, setModalExcluir] = useState(null);
  const [modalDetalhe, setModalDetalhe] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [novoNome, setNovoNome] = useState("");
  const [novoUrl, setNovoUrl] = useState("");
  const [novoEventos, setNovoEventos] = useState("");

  function handleNovoWebhook(e) {
    e.preventDefault();
    setWebhooks(ws => [
      ...ws,
      {
        id: ws.length + 1,
        nome: novoNome,
        url: novoUrl,
        status: "ativo",
        criadoEm: new Date().toISOString().slice(0,16).replace("T"," "),
        ultEvento: "-",
        eventos: novoEventos.split(",").map(ev => ev.trim()),
        logs: []
      }
    ]);
    setModalNovo(false);
    setNovoNome("");
    setNovoUrl("");
    setNovoEventos("");
    setFeedback("Webhook criado com sucesso!");
    setTimeout(() => setFeedback("") , 2000);
  }

  function handleEditarWebhook(e) {
    e.preventDefault();
    setWebhooks(ws => ws.map(w => w.id === modalEditar.id ? { ...modalEditar } : w));
    setModalEditar(null);
    setFeedback("Webhook editado com sucesso!");
    setTimeout(() => setFeedback("") , 2000);
  }

  function handleExcluirWebhook(id) {
    setWebhooks(ws => ws.filter(w => w.id !== id));
    setModalExcluir(null);
    setFeedback("Webhook excluído com sucesso!");
    setTimeout(() => setFeedback("") , 2000);
  }

  // Busca/filtro
  let filtrados = webhooks.filter(w =>
    (w.nome.toLowerCase().includes(busca.toLowerCase()) || w.url.toLowerCase().includes(busca.toLowerCase())) &&
    (filtroStatus === "" || w.status === filtroStatus)
  );
  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <h1 className="text-2xl font-bold flex items-center gap-2"><FaLink className="text-green-400" /> Webhooks
          <a href="#" className="ml-2 text-gray-400 hover:text-green-400" title="Saiba mais sobre webhooks"><FaInfoCircle /></a>
        </h1>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 text-white font-semibold shadow hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
          aria-label="Adicionar novo webhook"
          onClick={() => setModalNovo(true)}
        >
          <FaPlus /> Novo Webhook
        </button>
      </div>
      <div className="mb-6 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <FaSearch className="text-gray-400" />
          <input
            type="text"
            className="w-full sm:w-64 bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-gray-200 focus:outline-none focus:border-green-500"
            placeholder="Buscar por nome ou URL..."
            value={busca}
            onChange={e => setBusca(e.target.value)}
            aria-label="Buscar webhooks"
          />
        </div>
        <select
          className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-gray-200 focus:outline-none focus:border-green-500"
          value={filtroStatus}
          onChange={e => setFiltroStatus(e.target.value)}
          aria-label="Filtrar por status"
        >
          <option value="">Todos status</option>
          <option value="ativo">Ativo</option>
          <option value="inativo">Inativo</option>
        </select>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-900/20 text-blue-400 font-semibold shadow hover:bg-blue-700 hover:text-white transition" aria-label="Exportar webhooks" title="Exportar lista de webhooks">
          <FaFileExport /> Exportar
        </button>
      </div>
      {feedback && <span className="text-green-400 font-semibold animate-fade-in mb-4 block" role="alert">{feedback}</span>}
      {resultadoTeste && <span className="text-blue-400 font-semibold animate-fade-in mb-4 block" role="status">{resultadoTeste}</span>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtrados.map(w => (
          <div key={w.id} className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-5 flex flex-col gap-2 relative group" tabIndex={0} aria-label={`Webhook ${w.nome}`}>
            <div className="flex items-center gap-2 mb-2">
              <FaLink className="text-xl text-green-400" />
              <span className="font-bold text-lg text-white">{w.nome}</span>
              <span className={`ml-2 px-2 py-0.5 rounded text-xs font-bold ${w.status === "ativo" ? "bg-green-900 text-green-400" : "bg-red-900 text-red-400"}`}>{w.status === "ativo" ? "Ativo" : "Inativo"}</span>
            </div>
            <div className="text-sm text-gray-400 mb-1">{w.url}</div>
            <div className="text-xs px-2 py-0.5 rounded bg-gray-800 text-gray-200 inline-block font-semibold mb-2">Eventos: {w.eventos.join(", ")}</div>
            <div className="flex flex-row gap-2 items-center mb-2">
              <button className="w-11 h-11 flex items-center justify-center rounded-2xl bg-blue-900/10 hover:bg-blue-400/20 text-blue-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-300 shadow-sm" aria-label="Ver detalhes" onClick={() => setModalDetalhe(w)}>
                <FaEye />
              </button>
              <button className="w-11 h-11 flex items-center justify-center rounded-2xl bg-purple-900/10 hover:bg-purple-400/20 text-purple-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-purple-300 shadow-sm" aria-label="Editar webhook" onClick={() => setModalEditar(w)}>
                <FaEdit />
              </button>
              <button className="w-11 h-11 flex items-center justify-center rounded-2xl bg-red-600/10 hover:bg-red-600/30 text-red-500 font-bold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-red-300 border-2 border-red-300 shadow-sm" aria-label="Excluir webhook" onClick={() => setModalExcluir(w)}>
                <FaTrashAlt />
              </button>
              <button className="w-11 h-11 flex items-center justify-center rounded-2xl bg-green-900/10 hover:bg-green-400/20 text-green-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-green-300 shadow-sm" aria-label="Testar webhook" onClick={() => {
                setTestandoId(w.id);
                setResultadoTeste("");
                setTimeout(() => {
                  setResultadoTeste(`Teste do webhook '${w.nome}': ${w.status === "ativo" ? "Sucesso" : "Falha"}`);
                  setTestandoId(null);
                }, 1200);
              }} disabled={testandoId === w.id}>
                {testandoId === w.id ? <span className="animate-spin">...</span> : <FaCheckCircle />}
              </button>
              <button className="w-11 h-11 flex items-center justify-center rounded-2xl bg-gray-800/10 hover:bg-gray-800/30 text-gray-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-gray-300 shadow-sm" aria-label="Histórico de eventos" onClick={() => setModalHistorico(w)}>
                <FaInfoCircle />
              </button>
            </div>
            <div className="text-xs text-gray-400 mb-1">Criado em: {w.criadoEm}</div>
            <div className="text-xs text-gray-400 mb-1">Último evento: {w.ultEvento}</div>
            <div className="mt-2">
              <div className="font-bold text-sm text-gray-300 mb-1">Logs:</div>
              <div className="flex flex-col gap-1">
                {w.logs.length === 0 ? (
                  <span className="text-gray-500 text-xs">Nenhum log.</span>
                ) : (
                  w.logs.map((log, idx) => (
                    <span key={idx} className="text-gray-400 text-xs">{log}</span>
                  ))
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Modal Histórico de Eventos */}
      {modalHistorico && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
            <FaInfoCircle className="text-5xl text-blue-400 mb-2" />
            <div className="font-bold text-lg text-white mb-2">Histórico de eventos</div>
            <div className="text-gray-300 text-center mb-4">Webhook: <b>{modalHistorico.nome}</b></div>
            <div className="w-full flex flex-col gap-2">
              {modalHistorico.logs.length === 0 ? (
                <span className="text-gray-500 text-xs">Nenhum evento registrado.</span>
              ) : (
                modalHistorico.logs.map((log, idx) => (
                  <span key={idx} className="text-gray-400 text-xs">{log}</span>
                ))
              )}
            </div>
            <button className="mt-4 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalHistorico(null)}>Fechar</button>
          </div>
        </div>
      )}
      {/* Modal Novo Webhook */}
      {modalNovo && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <form className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-sm w-full flex flex-col gap-4" onSubmit={handleNovoWebhook}>
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoNome} onChange={e => setNovoNome(e.target.value)} required placeholder="Nome do webhook" />
            <input type="url" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoUrl} onChange={e => setNovoUrl(e.target.value)} required placeholder="URL do webhook" />
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoEventos} onChange={e => setNovoEventos(e.target.value)} required placeholder="Eventos (separados por vírgula)" />
            <div className="flex gap-3 mt-2">
              <button type="button" className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalNovo(false)}>Cancelar</button>
              <button type="submit" className="flex-1 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold transition">Criar</button>
            </div>
          </form>
        </div>
      )}
      {/* Modal Editar Webhook */}
      {modalEditar && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <form className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-sm w-full flex flex-col gap-4" onSubmit={handleEditarWebhook}>
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={modalEditar.nome} onChange={e => setModalEditar({ ...modalEditar, nome: e.target.value })} required placeholder="Nome do webhook" />
            <input type="url" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={modalEditar.url} onChange={e => setModalEditar({ ...modalEditar, url: e.target.value })} required placeholder="URL do webhook" />
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={modalEditar.eventos.join(", ")} onChange={e => setModalEditar({ ...modalEditar, eventos: e.target.value.split(",").map(ev => ev.trim()) })} required placeholder="Eventos (separados por vírgula)" />
            <div className="flex gap-3 mt-2">
              <button type="button" className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalEditar(null)}>Cancelar</button>
              <button type="submit" className="flex-1 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold transition">Salvar</button>
            </div>
          </form>
        </div>
      )}
      {/* Modal Excluir Webhook */}
      {modalExcluir && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-xs w-full flex flex-col items-center">
            <FaLink className="text-5xl text-red-400 mb-2" />
            <div className="text-lg font-bold text-white mb-2">Excluir webhook?</div>
            <div className="text-gray-300 text-center mb-4">Tem certeza que deseja excluir <b>{modalExcluir.nome}</b>?</div>
            <div className="flex gap-3 w-full">
              <button className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalExcluir(null)}>Cancelar</button>
              <button className="flex-1 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold transition" onClick={() => handleExcluirWebhook(modalExcluir.id)}>Excluir</button>
            </div>
          </div>
        </div>
      )}
      {/* Modal Detalhe Webhook */}
      {modalDetalhe && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
            <FaLink className="text-5xl text-green-400 mb-2" />
            <div className="font-bold text-lg text-white">{modalDetalhe.nome}</div>
            <div className="text-sm text-gray-400 mb-1">{modalDetalhe.url}</div>
            <div className="text-xs px-2 py-0.5 rounded bg-gray-800 text-gray-200 inline-block font-semibold mb-2">Eventos: {modalDetalhe.eventos.join(", ")}</div>
            <div className="text-xs text-gray-400 mb-1">Criado em: {modalDetalhe.criadoEm}</div>
            <div className="text-xs text-gray-400 mb-1">Último evento: {modalDetalhe.ultEvento}</div>
            <div className="w-full mt-4">
              <div className="font-bold text-sm text-gray-300 mb-2">Logs:</div>
              <div className="flex flex-col gap-2">
                {modalDetalhe.logs.length === 0 ? (
                  <span className="text-gray-500 text-xs">Nenhum log.</span>
                ) : (
                  modalDetalhe.logs.map((log, idx) => (
                    <span key={idx} className="text-gray-400 text-xs">{log}</span>
                  ))
                )}
              </div>
            </div>
            <button className="mt-4 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalDetalhe(null)}>Fechar</button>
          </div>
        </div>
      )}
    </div>
  );
}
