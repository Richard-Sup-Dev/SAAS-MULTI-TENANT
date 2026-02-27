"use client";
import { useState } from "react";
import { FaSearch, FaArrowUp, FaArrowDown, FaInfoCircle } from "react-icons/fa";
import { FaCrown, FaTrashAlt, FaEdit, FaEye, FaPlus, FaCheckCircle, FaTimesCircle } from "react-icons/fa";

// Removido mocks. Planos serão buscados do backend.

type Plano = typeof PLANOS_MOCK[number];

export default function PlanosPage() {
  const [planos, setPlanos] = useState([]);
    // Busca planos reais do backend
    React.useEffect(() => {
      async function fetchPlanos() {
        try {
          const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/plan`, {
            headers: { Authorization: token ? `Bearer ${token}` : '' }
          });
          if (res.ok) {
            const data = await res.json();
            setPlanos(Array.isArray(data) ? data : []);
          } else {
            setFeedbackPlano('Erro ao buscar planos');
          }
        } catch (err) {
          setFeedbackPlano('Erro ao buscar planos');
        }
      }
      fetchPlanos();
    }, []);
  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("");
  const [modalHistorico, setModalHistorico] = useState<Plano | null>(null);
  const [feedbackPlano, setFeedbackPlano] = useState("");
  const [modalNovo, setModalNovo] = useState(false);
  const [modalEditar, setModalEditar] = useState<Plano | null>(null);
  const [modalExcluir, setModalExcluir] = useState<Plano | null>(null);
  const [modalDetalhe, setModalDetalhe] = useState<Plano | null>(null);
  const [feedback, setFeedback] = useState("");
  const [novoNome, setNovoNome] = useState("");
  const [novoPreco, setNovoPreco] = useState("");
  const [novoRecursos, setNovoRecursos] = useState("");

  function handleNovoPlano(e) {
    e.preventDefault();
    setPlanos(pls => [
      ...pls,
      {
        id: pls.length + 1,
        nome: novoNome,
        preco: novoPreco,
        recursos: novoRecursos.split(",").map(r => r.trim()),
        status: "inativo",
        criadoEm: new Date().toISOString().slice(0,16).replace("T"," "),
        logs: []
      }
    ]);
    setModalNovo(false);
    setNovoNome("");
    setNovoPreco("");
    setNovoRecursos("");
    setFeedback("Plano criado com sucesso!");
    setTimeout(() => setFeedback("") , 2000);
  }

  function handleEditarPlano(e) {
    e.preventDefault();
    if (!modalEditar) return;
    setPlanos(pls => pls.map(pl => pl.id === modalEditar.id ? { ...modalEditar } : pl));
    setModalEditar(null);
    setFeedback("Plano editado com sucesso!");
    setTimeout(() => setFeedback("") , 2000);
  }

  function handleExcluirPlano(id) {
    setPlanos(pls => pls.filter(pl => pl.id !== id));
    setModalExcluir(null);
    setFeedback("Plano excluído com sucesso!");
    setTimeout(() => setFeedback("") , 2000);
  }

  // Busca/filtro
  let filtrados = planos.filter(pl =>
    (pl.nome.toLowerCase().includes(busca.toLowerCase())) &&
    (filtroStatus === "" || pl.status === filtroStatus)
  );
  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <h1 className="text-2xl font-bold flex items-center gap-2"><FaCrown className="text-yellow-400" /> Planos
          <a href="#" className="ml-2 text-gray-400 hover:text-yellow-400" title="Saiba mais sobre planos"><FaInfoCircle /></a>
        </h1>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-yellow-500 text-white font-semibold shadow hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          aria-label="Adicionar novo plano"
          onClick={() => setModalNovo(true)}
        >
          <FaPlus /> Novo Plano
        </button>
      </div>
      <div className="mb-6 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <FaSearch className="text-gray-400" />
          <input
            type="text"
            className="w-full sm:w-64 bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-gray-200 focus:outline-none focus:border-yellow-500"
            placeholder="Buscar por nome..."
            value={busca}
            onChange={e => setBusca(e.target.value)}
            aria-label="Buscar planos"
          />
        </div>
        <select
          className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-gray-200 focus:outline-none focus:border-yellow-500"
          value={filtroStatus}
          onChange={e => setFiltroStatus(e.target.value)}
          aria-label="Filtrar por status"
        >
          <option value="">Todos status</option>
          <option value="ativo">Ativo</option>
          <option value="inativo">Inativo</option>
        </select>
      </div>
      {feedback && <span className="text-yellow-400 font-semibold animate-fade-in mb-4 block" role="alert">{feedback}</span>}
      {feedbackPlano && <span className="text-green-400 font-semibold animate-fade-in mb-4 block" role="status">{feedbackPlano}</span>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtrados.map(pl => (
          <div key={pl.id} className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-5 flex flex-col gap-2 relative group" tabIndex={0} aria-label={`Plano ${pl.nome}`}>
            <div className="flex items-center gap-2 mb-2">
              <FaCrown className="text-xl text-yellow-400" />
              <span className="font-bold text-lg text-white">{pl.nome}</span>
              <span className={`ml-2 px-2 py-0.5 rounded text-xs font-bold ${pl.status === "ativo" ? "bg-green-900 text-green-400" : "bg-red-900 text-red-400"}`}>{pl.status === "ativo" ? "Ativo" : "Inativo"}</span>
            </div>
            <div className="text-sm text-gray-400 mb-1">Preço: {pl.preco}</div>
            <div className="text-xs px-2 py-0.5 rounded bg-gray-800 text-gray-200 inline-block font-semibold mb-2">Recursos: {pl.recursos.join(", ")}</div>
            <div className="flex flex-row gap-2 items-center mb-2">
              <button className="w-11 h-11 flex items-center justify-center rounded-2xl bg-blue-900/10 hover:bg-blue-400/20 text-blue-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-300 shadow-sm" aria-label="Ver detalhes" onClick={() => setModalDetalhe(pl)}>
                <FaEye />
              </button>
              <button className="w-11 h-11 flex items-center justify-center rounded-2xl bg-purple-900/10 hover:bg-purple-400/20 text-purple-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-purple-300 shadow-sm" aria-label="Editar plano" onClick={() => setModalEditar(pl)}>
                <FaEdit />
              </button>
              <button className="w-11 h-11 flex items-center justify-center rounded-2xl bg-red-600/10 hover:bg-red-600/30 text-red-500 font-bold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-red-300 border-2 border-red-300 shadow-sm" aria-label="Excluir plano" onClick={() => setModalExcluir(pl)}>
                <FaTrashAlt />
              </button>
              <button className="w-11 h-11 flex items-center justify-center rounded-2xl bg-green-900/10 hover:bg-green-400/20 text-green-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-green-300 shadow-sm" aria-label="Upgrade de plano" onClick={() => {
                setFeedbackPlano("");
                setTimeout(() => {
                  setFeedbackPlano(`Upgrade realizado para '${pl.nome}'!`);
                }, 1200);
              }}>
                <FaArrowUp />
              </button>
              <button className="w-11 h-11 flex items-center justify-center rounded-2xl bg-yellow-900/10 hover:bg-yellow-400/20 text-yellow-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-yellow-300 shadow-sm" aria-label="Downgrade de plano" onClick={() => {
                setFeedbackPlano("");
                setTimeout(() => {
                  setFeedbackPlano(`Downgrade realizado para '${pl.nome}'!`);
                }, 1200);
              }}>
                <FaArrowDown />
              </button>
              <button className="w-11 h-11 flex items-center justify-center rounded-2xl bg-gray-800/10 hover:bg-gray-800/30 text-gray-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-gray-300 shadow-sm" aria-label="Histórico de plano" onClick={() => setModalHistorico(pl)}>
                <FaInfoCircle />
              </button>
            </div>
            <div className="text-xs text-gray-400 mb-1">Criado em: {pl.criadoEm}</div>
            <div className="mt-2">
              <div className="font-bold text-sm text-gray-300 mb-1">Logs:</div>
              <div className="flex flex-col gap-1">
                {pl.logs.length === 0 ? (
                  <span className="text-gray-500 text-xs">Nenhum log.</span>
                ) : (
                  pl.logs.map((log, idx) => (
                    <span key={idx} className="text-gray-400 text-xs">{log}</span>
                  ))
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Modal Histórico de Plano */}
      {modalHistorico && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
            <FaInfoCircle className="text-5xl text-yellow-400 mb-2" />
            <div className="font-bold text-lg text-white mb-2">Histórico de plano</div>
            <div className="text-gray-300 text-center mb-4">Plano: <b>{modalHistorico.nome}</b></div>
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
      {/* Modal Novo Plano */}
      {modalNovo && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <form className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-sm w-full flex flex-col gap-4" onSubmit={handleNovoPlano}>
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoNome} onChange={e => setNovoNome(e.target.value)} required placeholder="Nome do plano" />
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoPreco} onChange={e => setNovoPreco(e.target.value)} required placeholder="Preço" />
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoRecursos} onChange={e => setNovoRecursos(e.target.value)} required placeholder="Recursos (separados por vírgula)" />
            <div className="flex gap-3 mt-2">
              <button type="button" className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalNovo(false)}>Cancelar</button>
              <button type="submit" className="flex-1 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white font-bold transition">Criar</button>
            </div>
          </form>
        </div>
      )}
      {/* Modal Editar Plano */}
      {modalEditar && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <form className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-sm w-full flex flex-col gap-4" onSubmit={handleEditarPlano}>
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={modalEditar.nome} onChange={e => setModalEditar({ ...modalEditar, nome: e.target.value })} required placeholder="Nome do plano" />
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={modalEditar.preco} onChange={e => setModalEditar({ ...modalEditar, preco: e.target.value })} required placeholder="Preço" />
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={modalEditar.recursos.join(", ")} onChange={e => setModalEditar({ ...modalEditar, recursos: e.target.value.split(",").map(r => r.trim()) })} required placeholder="Recursos (separados por vírgula)" />
            <div className="flex gap-3 mt-2">
              <button type="button" className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalEditar(null)}>Cancelar</button>
              <button type="submit" className="flex-1 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white font-bold transition">Salvar</button>
            </div>
          </form>
        </div>
      )}
      {/* Modal Excluir Plano */}
      {modalExcluir && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-xs w-full flex flex-col items-center">
            <FaCrown className="text-5xl text-red-400 mb-2" />
            <div className="text-lg font-bold text-white mb-2">Excluir plano?</div>
            <div className="text-gray-300 text-center mb-4">Tem certeza que deseja excluir <b>{modalExcluir.nome}</b>?</div>
            <div className="flex gap-3 w-full">
              <button className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalExcluir(null)}>Cancelar</button>
              <button className="flex-1 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold transition" onClick={() => handleExcluirPlano(modalExcluir.id)}>Excluir</button>
            </div>
          </div>
        </div>
      )}
      {/* Modal Detalhe Plano */}
      {modalDetalhe && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
            <FaCrown className="text-5xl text-yellow-400 mb-2" />
            <div className="font-bold text-lg text-white">{modalDetalhe.nome}</div>
            <div className="text-sm text-gray-400 mb-1">Preço: {modalDetalhe.preco}</div>
            <div className="text-xs px-2 py-0.5 rounded bg-gray-800 text-gray-200 inline-block font-semibold mb-2">Recursos: {modalDetalhe.recursos.join(", ")}</div>
            <div className="text-xs text-gray-400 mb-1">Status: {modalDetalhe.status === "ativo" ? "Ativo" : "Inativo"}</div>
            <div className="text-xs text-gray-400 mb-1">Criado em: {modalDetalhe.criadoEm}</div>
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
