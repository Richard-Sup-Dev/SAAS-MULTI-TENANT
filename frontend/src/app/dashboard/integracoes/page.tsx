"use client";
import { FaPlug, FaCheckCircle, FaTimesCircle, FaSyncAlt, FaPlus, FaEdit, FaTrash, FaSearch, FaExclamationCircle } from "react-icons/fa";
import { useState } from "react";

export default function Page() {
  const INTEGRACOES_MOCK = [
  {
    id: 1,
    nome: "Google Drive",
    descricao: "Sincronize arquivos e relatórios automaticamente.",
    status: "Ativa",
    ultimaSincronizacao: "2026-02-05 09:00"
    , tipo: "SaaS",
    logs: ["Sincronização concluída", "Arquivo exportado"]
  },
  {
    id: 2,
    nome: "Slack",
    descricao: "Receba notificações e alertas em tempo real.",
    status: "Ativa",
    ultimaSincronizacao: "2026-02-05 08:30"
    , tipo: "API",
    logs: ["Notificação enviada", "Conexão estabelecida"]
  },
  {
    id: 3,
    nome: "Zapier",
    descricao: "Automatize fluxos entre apps e serviços.",
    status: "Inativa",
    ultimaSincronizacao: "2026-01-30 17:10"
    , tipo: "Webhook",
    logs: ["Desativada pelo usuário"]
  },
  {
    id: 4,
    nome: "API Externa",
    descricao: "Integração personalizada via API.",
    status: "Erro",
    ultimaSincronizacao: "2026-02-04 22:10"
    , tipo: "API",
    logs: ["Erro de autenticação", "Tentativa de sincronização falhou"]
  }
];

  type Integracao = {
      // Removido mocks. Integrações serão buscadas do backend.
      const [integracoes, setIntegracoes] = useState<Integracao[]>([]);
      // Busca integrações reais do backend
      useEffect(() => {
        async function fetchIntegracoes() {
          try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:4000/integrations', {
              headers: { Authorization: `Bearer ${token}` }
            });
            if (res.ok) {
              const data = await res.json();
              setIntegracoes(data);
            }
          } catch (err) {
            // Pode adicionar feedback de erro se desejar
          }
        }
        fetchIntegracoes();
      }, []);
    ]);
    setNovaIntegracao({ nome: "", descricao: "", tipo: "API" });
    setModalNova(false);
  }
  function handleRemoverIntegracao(id) {
    setIntegracoes(integ => integ.filter(i => i.id !== id));
    setModalRemover(null);
  }
  function handleEditarIntegracao(id, dados) {
    setIntegracoes(integ => integ.map(i => i.id === id ? { ...i, ...dados } : i));
    setModalEditar(null);
  }
  function handleTesteConexao(id) {
    setLogTeste("Testando conexão...");
    setTimeout(() => {
      setLogTeste("Conexão bem-sucedida!");
    }, 1200);
  }
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <FaPlug className="text-yellow-400" /> Integrações
      </h1>
      <div className="mb-6 flex flex-wrap gap-3 items-center justify-center w-full">
        <div className="flex flex-wrap gap-3 items-center justify-center w-full max-w-4xl">
          <input type="text" className="bg-gray-900 border border-gray-800 rounded-lg px-2 py-2 text-gray-200 min-w-[160px]" placeholder="Buscar integração..." value={filtroNome} onChange={e => setFiltroNome(e.target.value)} />
          <select className="bg-gray-900 border border-gray-800 rounded-lg px-2 py-2 text-gray-200 min-w-[140px]" value={filtroStatus} onChange={e => setFiltroStatus(e.target.value)}>
            <option value="">Todos status</option>
            {statusOpcoes.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <button className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold transition flex items-center gap-2 min-w-[140px]" onClick={() => setModalNova(true)} aria-label="Nova integração" title="Adicionar integração">
            <FaPlus /> Nova integração
          </button>
          {badgeErro > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-red-600 text-white text-xs font-bold animate-pulse flex items-center gap-1" title="Integrações com erro"><FaExclamationCircle /> {badgeErro} erro(s)</span>
          )}
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-8 w-full">
        {filtrados.length === 0 && (
          <div className="w-full text-center text-gray-400 py-12">Nenhuma integração encontrada.</div>
        )}
        {filtrados.map(i => (
          <div key={i.id} className={`bg-gray-900 border border-gray-800 rounded-2xl shadow-xl p-6 flex flex-col gap-3 relative w-full max-w-md min-w-[280px] transition-all duration-300 hover:scale-[1.02]`}>
            <div className="flex items-center gap-3 mb-2">
              <FaPlug className="text-yellow-400 text-xl" />
              <span className="font-bold text-lg text-white">{i.nome}</span>
              <span className="text-xs px-2 py-0.5 rounded bg-gray-800/60 text-gray-300 ml-2">{i.tipo}</span>
              {i.status === "Ativa" && <FaCheckCircle className="text-green-400 ml-2" title="Ativa" />}
              {i.status === "Inativa" && <FaTimesCircle className="text-gray-400 ml-2" title="Inativa" />}
              {i.status === "Erro" && <FaTimesCircle className="text-red-400 ml-2 animate-pulse" title="Erro" />}
            </div>
            <div className="text-sm text-gray-400 mb-1">{i.descricao}</div>
            <div className="text-xs px-2 py-0.5 rounded bg-gray-800/60 text-gray-300 inline-block font-semibold mb-1 flex items-center gap-1"><FaSyncAlt /> Última sincronização: {i.ultimaSincronizacao}</div>
            <div className={`text-xs px-2 py-0.5 rounded inline-block font-semibold mb-1 flex items-center gap-1 ${i.status === "Ativa" ? "bg-green-900/80 text-green-200" : i.status === "Erro" ? "bg-red-900/80 text-red-200" : "bg-gray-900/80 text-gray-200"}`}>{i.status}</div>
            <div className="flex flex-row flex-wrap gap-4 mt-4 justify-center items-center w-full">
              <button className="w-32 py-3 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-bold transition flex items-center justify-center gap-2" aria-label="Detalhes" title="Ver detalhes da integração" onClick={() => setModalDetalhe(i)}>
                Detalhes
              </button>
              <button className="w-32 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition flex items-center justify-center gap-2" aria-label="Testar conexão" title="Testar conexão" onClick={() => handleTesteConexao(i.id)}>
                Testar
              </button>
              <button className="w-32 py-3 rounded-lg bg-yellow-600 hover:bg-yellow-700 text-white font-bold transition flex items-center justify-center gap-2" aria-label="Editar" title="Editar integração" onClick={() => setModalEditar(i)}>
                <FaEdit /> Editar
              </button>
              <button className="w-32 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold transition flex items-center justify-center gap-2" aria-label="Remover" title="Remover integração" onClick={() => setModalRemover(i)}>
                <FaTrash /> Remover
              </button>
            </div>
            <div className="mt-2">
              <div className="font-bold text-xs text-gray-300 mb-1">Logs:</div>
              <ul className="text-xs text-gray-400 bg-gray-800 rounded p-2">
                {i.logs.map((log, idx) => <li key={idx}>{log}</li>)}
              </ul>
              {logTeste && <div className="text-xs text-blue-400 mt-2">{logTeste}</div>}
            </div>
          </div>
        ))}
            {/* Modal Nova Integração */}
            {modalNova && (
              <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
                <form className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3" onSubmit={handleNovaIntegracao}>
                  <div className="flex items-center gap-2 mb-2">
                    <FaPlug className="text-yellow-400 text-xl" />
                    <span className="font-bold text-lg text-white">Nova Integração</span>
                  </div>
                  <input type="text" className="bg-gray-800 border border-gray-700 rounded-lg px-2 py-2 text-gray-200 w-full" placeholder="Nome" value={novaIntegracao.nome} onChange={e => setNovaIntegracao(f => ({ ...f, nome: e.target.value }))} required />
                  <textarea className="bg-gray-800 border border-gray-700 rounded-lg px-2 py-2 text-gray-200 w-full" placeholder="Descrição" value={novaIntegracao.descricao} onChange={e => setNovaIntegracao(f => ({ ...f, descricao: e.target.value }))} required />
                  <select className="bg-gray-800 border border-gray-700 rounded-lg px-2 py-2 text-gray-200 w-full" value={novaIntegracao.tipo} onChange={e => setNovaIntegracao(f => ({ ...f, tipo: e.target.value }))}>
                    {tiposOpcoes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <div className="flex gap-2 mt-2">
                    <button type="submit" className="flex-1 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold transition">Salvar</button>
                    <button type="button" className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-bold transition" onClick={() => setModalNova(false)}>Cancelar</button>
                  </div>
                </form>
              </div>
            )}
            {/* Modal Editar Integração */}
            {modalEditar && (
              <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
                <form className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3" onSubmit={e => {e.preventDefault(); handleEditarIntegracao(modalEditar.id, modalEditar);}}>
                  <div className="flex items-center gap-2 mb-2">
                    <FaEdit className="text-yellow-400 text-xl" />
                    <span className="font-bold text-lg text-white">Editar Integração</span>
                  </div>
                  <input type="text" className="bg-gray-800 border border-gray-700 rounded-lg px-2 py-2 text-gray-200 w-full" placeholder="Nome" value={modalEditar.nome} onChange={e => setModalEditar(f => f ? { ...f, nome: e.target.value } : f)} required />
                  <textarea className="bg-gray-800 border border-gray-700 rounded-lg px-2 py-2 text-gray-200 w-full" placeholder="Descrição" value={modalEditar.descricao} onChange={e => setModalEditar(f => f ? { ...f, descricao: e.target.value } : f)} required />
                  <select className="bg-gray-800 border border-gray-700 rounded-lg px-2 py-2 text-gray-200 w-full" value={modalEditar.tipo} onChange={e => setModalEditar(f => f ? { ...f, tipo: e.target.value } : f)}>
                    {tiposOpcoes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <div className="flex gap-2 mt-2">
                    <button type="submit" className="flex-1 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold transition">Salvar</button>
                    <button type="button" className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-bold transition" onClick={() => setModalEditar(null)}>Cancelar</button>
                  </div>
                </form>
              </div>
            )}
            {/* Modal Remover Integração */}
            {modalRemover && (
              <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
                <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
                  <div className="flex items-center gap-2 mb-2">
                    <FaTrash className="text-red-400 text-xl" />
                    <span className="font-bold text-lg text-white">Remover Integração</span>
                  </div>
                  <div className="text-sm text-gray-400 mb-1">Tem certeza que deseja remover <span className="font-bold text-red-400">{modalRemover.nome}</span>?</div>
                  <div className="flex gap-2 mt-2">
                    <button className="flex-1 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold transition" onClick={() => handleRemoverIntegracao(modalRemover.id)}>Remover</button>
                    <button className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-bold transition" onClick={() => setModalRemover(null)}>Cancelar</button>
                  </div>
                </div>
              </div>
            )}
      </div>
      {/* Modal Detalhe Integração */}
      {modalDetalhe && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
            <div className="flex items-center gap-2 mb-2">
              <FaPlug className="text-yellow-400 text-xl" />
              <span className="font-bold text-lg text-white">{modalDetalhe.nome}</span>
            </div>
            <div className="text-sm text-gray-400 mb-1">{modalDetalhe.descricao}</div>
            <div className="text-xs px-2 py-0.5 rounded bg-gray-800/60 text-gray-300 inline-block font-semibold mb-1 flex items-center gap-1"><FaSyncAlt /> Última sincronização: {modalDetalhe.ultimaSincronizacao}</div>
            <div className={`text-xs px-2 py-0.5 rounded inline-block font-semibold mb-1 flex items-center gap-1 ${modalDetalhe.status === "Ativa" ? "bg-green-900/80 text-green-200" : modalDetalhe.status === "Erro" ? "bg-red-900/80 text-red-200" : "bg-gray-900/80 text-gray-200"}`}>{modalDetalhe.status}</div>
            <button className="mt-4 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition flex items-center gap-2" onClick={() => setModalDetalhe(null)}>Fechar</button>
          </div>
        </div>
      )}
    </div>
  );
}
