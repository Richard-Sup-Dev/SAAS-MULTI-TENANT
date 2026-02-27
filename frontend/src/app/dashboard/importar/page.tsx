"use client";
import { useState } from "react";
import { FaSearch, FaFileUpload, FaInfoCircle } from "react-icons/fa";
import { FaFileImport, FaTrashAlt, FaEdit, FaEye, FaPlus, FaCheckCircle, FaTimesCircle } from "react-icons/fa";

// Removido mocks. Importações serão buscadas do backend.

type Importacao = {
  id: number;
  nome: string;
  tipo: string;
  status: string;
  criadoEm: string;
  concluidoEm: string;
  logs: string[];
};

export default function ImportacoesPage() {
  const [importacoes, setImportacoes] = useState<Importacao[]>([]);
    // Busca importações reais do backend
    useEffect(() => {
      async function fetchImportacoes() {
        try {
          const token = localStorage.getItem('token');
          const res = await fetch('http://localhost:4000/imports', {
            headers: { Authorization: `Bearer ${token}` }
          });
          if (res.ok) {
            const data = await res.json();
            setImportacoes(data);
          }
        } catch (err) {
          // Pode adicionar feedback de erro se desejar
        }
      }
      fetchImportacoes();
    }, []);
  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("");
  const [modalHistorico, setModalHistorico] = useState<Importacao | null>(null);
  const [feedbackImport, setFeedbackImport] = useState("");
  const [modalNovo, setModalNovo] = useState(false);
  const [modalEditar, setModalEditar] = useState<Importacao | null>(null);
  const [modalExcluir, setModalExcluir] = useState<Importacao | null>(null);
  const [modalDetalhe, setModalDetalhe] = useState<Importacao | null>(null);
  const [feedback, setFeedback] = useState("");
  const [novoNome, setNovoNome] = useState("");
  const [novoTipo, setNovoTipo] = useState("");

  function handleNovaImportacao(e) {
    e.preventDefault();
    setImportacoes(imps => [
      ...imps,
      {
        id: imps.length + 1,
        nome: novoNome,
        tipo: novoTipo,
        status: "pendente",
        criadoEm: new Date().toISOString().slice(0,16).replace("T"," "),
        concluidoEm: "-",
        logs: []
      }
    ]);
    setModalNovo(false);
    setNovoNome("");
    setNovoTipo("");
    setFeedback("Importação criada com sucesso!");
    setTimeout(() => setFeedback("") , 2000);
  }

  function handleEditarImportacao(e) {
    e.preventDefault();
    setImportacoes(imps => imps.map(imp => imp.id === modalEditar?.id ? { ...modalEditar! } : imp));
    setModalEditar(null);
    setFeedback("Importação editada com sucesso!");
    setTimeout(() => setFeedback("") , 2000);
  }

  function handleExcluirImportacao(id) {
    setImportacoes(imps => imps.filter(imp => imp.id !== id));
    setModalExcluir(null);
    setFeedback("Importação excluída com sucesso!");
    setTimeout(() => setFeedback("") , 2000);
  }

  // Busca/filtro
  let filtrados = importacoes.filter(imp =>
    (imp.nome.toLowerCase().includes(busca.toLowerCase()) || imp.tipo.toLowerCase().includes(busca.toLowerCase())) &&
    (filtroStatus === "" || imp.status === filtroStatus)
  );
  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <h1 className="text-2xl font-bold flex items-center gap-2"><FaFileImport className="text-green-400" /> Importações
          <a href="#" className="ml-2 text-gray-400 hover:text-green-400" title="Saiba mais sobre importações"><FaInfoCircle /></a>
        </h1>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 text-white font-semibold shadow hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
          aria-label="Adicionar nova importação"
          onClick={() => setModalNovo(true)}
        >
          <FaPlus /> Nova Importação
        </button>
      </div>
      <div className="mb-6 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <FaSearch className="text-gray-400" />
          <input
            type="text"
            className="w-full sm:w-64 bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-gray-200 focus:outline-none focus:border-green-500"
            placeholder="Buscar por nome ou tipo..."
            value={busca}
            onChange={e => setBusca(e.target.value)}
            aria-label="Buscar importações"
          />
        </div>
        <select
          className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-gray-200 focus:outline-none focus:border-green-500"
          value={filtroStatus}
          onChange={e => setFiltroStatus(e.target.value)}
          aria-label="Filtrar por status"
        >
          <option value="">Todos status</option>
          <option value="concluída">Concluída</option>
          <option value="pendente">Pendente</option>
        </select>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-900/20 text-blue-400 font-semibold shadow hover:bg-blue-700 hover:text-white transition" aria-label="Importar arquivo" title="Importar arquivo mock" onClick={() => {
          setFeedbackImport("");
          setTimeout(() => {
            setFeedbackImport("Arquivo importado e processado!");
          }, 1200);
        }}>
          <FaFileUpload /> Importar arquivo
        </button>
      </div>
      {feedback && <span className="text-green-400 font-semibold animate-fade-in mb-4 block" role="alert">{feedback}</span>}
      {feedbackImport && <span className="text-blue-400 font-semibold animate-fade-in mb-4 block" role="status">{feedbackImport}</span>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtrados.map(imp => (
          <div key={imp.id} className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-5 flex flex-col gap-2 relative group" tabIndex={0} aria-label={`Importação ${imp.nome}`}>
            <div className="flex items-center gap-2 mb-2">
              <FaFileImport className="text-xl text-green-400" />
              <span className="font-bold text-lg text-white">{imp.nome}</span>
              <span className={`ml-2 px-2 py-0.5 rounded text-xs font-bold ${imp.status === "concluída" ? "bg-green-900 text-green-400" : imp.status === "pendente" ? "bg-yellow-900 text-yellow-400" : "bg-red-900 text-red-400"}`}>{imp.status}</span>
            </div>
            <div className="text-sm text-gray-400 mb-1">Tipo: {imp.tipo}</div>
            <div className="flex flex-row gap-2 items-center mb-2">
              <button className="w-11 h-11 flex items-center justify-center rounded-2xl bg-blue-900/10 hover:bg-blue-400/20 text-blue-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-300 shadow-sm" aria-label="Ver detalhes" onClick={() => setModalDetalhe(imp)}>
                <FaEye />
              </button>
              <button className="w-11 h-11 flex items-center justify-center rounded-2xl bg-purple-900/10 hover:bg-purple-400/20 text-purple-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-purple-300 shadow-sm" aria-label="Editar importação" onClick={() => setModalEditar(imp)}>
                <FaEdit />
              </button>
              <button className="w-11 h-11 flex items-center justify-center rounded-2xl bg-red-600/10 hover:bg-red-600/30 text-red-500 font-bold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-red-300 border-2 border-red-300 shadow-sm" aria-label="Excluir importação" onClick={() => setModalExcluir(imp)}>
                <FaTrashAlt />
              </button>
            </div>
            <div className="text-xs text-gray-400 mb-1">Criado em: {imp.criadoEm}</div>
            <div className="text-xs text-gray-400 mb-1">Concluído em: {imp.concluidoEm}</div>
            <div className="mt-2">
              <div className="font-bold text-sm text-gray-300 mb-1">Logs:</div>
              <div className="flex flex-col gap-1">
                {imp.logs.length === 0 ? (
                  <span className="text-gray-500 text-xs">Nenhum log.</span>
                ) : (
                  imp.logs.map((log, idx) => (
                    <span key={idx} className="text-gray-400 text-xs">{log}</span>
                  ))
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Modal Histórico de Importação */}
      {modalHistorico && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
            <FaInfoCircle className="text-5xl text-green-400 mb-2" />
            <div className="font-bold text-lg text-white mb-2">Histórico de importação</div>
            <div className="text-gray-300 text-center mb-4">Importação: <b>{modalHistorico.nome}</b></div>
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
      {/* Modal Nova Importação */}
      {modalNovo && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <form className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-sm w-full flex flex-col gap-4" onSubmit={handleNovaImportacao}>
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoNome} onChange={e => setNovoNome(e.target.value)} required placeholder="Nome da importação" />
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoTipo} onChange={e => setNovoTipo(e.target.value)} required placeholder="Tipo (ex: PDF, CSV)" />
            <div className="flex gap-3 mt-2">
              <button type="button" className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalNovo(false)}>Cancelar</button>
              <button type="submit" className="flex-1 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold transition">Criar</button>
            </div>
          </form>
        </div>
      )}
      {/* Modal Editar Importação */}
      {modalEditar && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <form className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-sm w-full flex flex-col gap-4" onSubmit={handleEditarImportacao}>
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={modalEditar.nome} onChange={e => setModalEditar({ ...modalEditar, nome: e.target.value })} required placeholder="Nome da importação" />
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={modalEditar.tipo} onChange={e => setModalEditar({ ...modalEditar, tipo: e.target.value })} required placeholder="Tipo (ex: PDF, CSV)" />
            <div className="flex gap-3 mt-2">
              <button type="button" className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalEditar(null)}>Cancelar</button>
              <button type="submit" className="flex-1 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold transition">Salvar</button>
            </div>
          </form>
        </div>
      )}
      {/* Modal Excluir Importação */}
      {modalExcluir && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-xs w-full flex flex-col items-center">
            <FaFileImport className="text-5xl text-red-400 mb-2" />
            <div className="text-lg font-bold text-white mb-2">Excluir importação?</div>
            <div className="text-gray-300 text-center mb-4">Tem certeza que deseja excluir <b>{modalExcluir.nome}</b>?</div>
            <div className="flex gap-3 w-full">
              <button className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalExcluir(null)}>Cancelar</button>
              <button className="flex-1 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold transition" onClick={() => handleExcluirImportacao(modalExcluir.id)}>Excluir</button>
            </div>
          </div>
        </div>
      )}
      {/* Modal Detalhe Importação */}
      {modalDetalhe && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
            <FaFileImport className="text-5xl text-green-400 mb-2" />
            <div className="font-bold text-lg text-white">{modalDetalhe.nome}</div>
            <div className="text-sm text-gray-400 mb-1">Tipo: {modalDetalhe.tipo}</div>
            <div className="text-xs px-2 py-0.5 rounded bg-gray-800 text-gray-200 inline-block font-semibold mb-2">Status: {modalDetalhe.status}</div>
            <div className="text-xs text-gray-400 mb-1">Criado em: {modalDetalhe.criadoEm}</div>
            <div className="text-xs text-gray-400 mb-1">Concluído em: {modalDetalhe.concluidoEm}</div>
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
