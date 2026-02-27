"use client";
import { FaBriefcase, FaPlus, FaEdit, FaTrashAlt, FaSearch, FaEye } from "react-icons/fa";
import { useState } from "react";




const TIPOS_OPCOES = ["Pessoal", "Equipe"];
const STATUS_OPCOES = ["ativo", "arquivado"];

export default function WorkspacePage() {
  const [workspaces, setWorkspaces] = useState([]);
  const [projetos, setProjetos] = useState([]);
  const [equipes, setEquipes] = useState([]);
    // Busca workspaces reais do backend
    React.useEffect(() => {
      async function fetchWorkspaces() {
        try {
          const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/workspace`, {
            headers: { Authorization: token ? `Bearer ${token}` : '' }
          });
          if (res.ok) {
            const data = await res.json();
            setWorkspaces(Array.isArray(data) ? data : []);
          } else {
            setFeedback('Erro ao buscar workspaces');
          }
        } catch (err) {
          setFeedback('Erro ao buscar workspaces');
        }
      }
      async function fetchProjetos() {
        try {
          const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/project`, {
            headers: { Authorization: token ? `Bearer ${token}` : '' }
          });
          if (res.ok) {
            const data = await res.json();
            setProjetos(Array.isArray(data) ? data : []);
          }
        } catch {}
      }
      async function fetchEquipes() {
        try {
          const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/team`, {
            headers: { Authorization: token ? `Bearer ${token}` : '' }
          });
          if (res.ok) {
            const data = await res.json();
            setEquipes(Array.isArray(data) ? data : []);
          }
        } catch {}
      }
      fetchWorkspaces();
      fetchProjetos();
      fetchEquipes();
    }, []);
  const [busca, setBusca] = useState("");
  const [pagina, setPagina] = useState(1);
  const porPagina = 4;
  const [modalNovo, setModalNovo] = useState(false);
  const [modalEditar, setModalEditar] = useState(null);
  const [modalExcluir, setModalExcluir] = useState(null);
  const [modalDetalhe, setModalDetalhe] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [erroWorkspace, setErroWorkspace] = useState("");
  const [novoNome, setNovoNome] = useState("");
  const [novoDescricao, setNovoDescricao] = useState("");
  const [novoTipo, setNovoTipo] = useState(TIPOS_OPCOES[0]);
  const [novoStatus, setNovoStatus] = useState(STATUS_OPCOES[0]);
  const [novoProjetos, setNovoProjetos] = useState([]);
  const [novoEquipes, setNovoEquipes] = useState([]);
  const [novoAvatar, setNovoAvatar] = useState(null);
  const [novoComentario, setNovoComentario] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("");

  let filtrados = workspaces.filter(w => {
    let matchBusca = w.nome.toLowerCase().includes(busca.toLowerCase()) || w.descricao.toLowerCase().includes(busca.toLowerCase());
    let matchTipo = !filtroTipo || w.tipo === filtroTipo;
    let matchStatus = !filtroStatus || w.status === filtroStatus;
    return matchBusca && matchTipo && matchStatus;
  });
  const totalPaginas = Math.ceil(filtrados.length / porPagina);
  filtrados = filtrados.slice((pagina - 1) * porPagina, pagina * porPagina);

  function handleNovoWorkspace(e) {
    e.preventDefault();
    setErroWorkspace("");
    if (novoNome.trim().length < 3) {
      setErroWorkspace("O nome do workspace deve ter pelo menos 3 caracteres.");
      return;
    }
    if (workspaces.some(w => w.nome.trim().toLowerCase() === novoNome.trim().toLowerCase())) {
      setErroWorkspace("Já existe um workspace com esse nome.");
      return;
    }
    const dataCriacao = new Date().toISOString().slice(0, 10);
    const historico = novoComentario ? [{ texto: novoComentario, data: dataCriacao }] : [];
    setWorkspaces(w => [
      ...w,
      {
        id: w.length + 1,
        nome: novoNome,
        descricao: novoDescricao,
        tipo: novoTipo,
        status: novoStatus,
        projetos: novoProjetos,
        equipes: novoEquipes,
        avatar: novoAvatar,
        historico,
      },
    ]);
    setModalNovo(false);
    setNovoNome("");
    setNovoDescricao("");
    setNovoTipo(TIPOS_OPCOES[0]);
    setNovoStatus(STATUS_OPCOES[0]);
    setNovoProjetos([]);
    setNovoEquipes([]);
    setNovoAvatar(null);
    setNovoComentario("");
    setFeedback("Workspace criado com sucesso!");
    setTimeout(() => setFeedback("") , 2000);
  }

  function handleEditarWorkspace(e) {
    e.preventDefault();
    setWorkspaces(w =>
      w.map(wItem =>
        wItem.id === modalEditar.id ? { ...modalEditar } : wItem
      )
    );
    setModalEditar(null);
    setFeedback("Workspace editado com sucesso!");
    setTimeout(() => setFeedback("") , 2000);
  }

  function handleExcluirWorkspace(id) {
    setWorkspaces(w => w.filter(ws => ws.id !== id));
    setModalExcluir(null);
    setFeedback("Workspace excluído com sucesso!");
    setTimeout(() => setFeedback("") , 2000);
  }

  function handleStatusChange(id, novoStatus) {
    setWorkspaces(w => w.map(ws => ws.id === id ? { ...ws, status: novoStatus } : ws));
    setFeedback("Status alterado!");
    setTimeout(() => setFeedback("") , 2000);
  }

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <h1 className="text-2xl font-bold flex items-center gap-2"><FaBriefcase className="text-green-400" /> Workspaces</h1>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 text-white font-semibold shadow hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
          aria-label="Adicionar novo workspace"
          onClick={() => setModalNovo(true)}
        >
          <FaPlus /> Novo Workspace
        </button>
      </div>
      <div className="mb-6 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <input
          type="text"
          className="w-full sm:w-80 bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-gray-200 focus:outline-none focus:border-green-500"
          placeholder="Buscar por nome ou descrição..."
          value={busca}
          onChange={e => setBusca(e.target.value)}
          aria-label="Buscar workspaces"
        />
        <select className="bg-gray-900 border border-gray-800 rounded-lg px-2 py-2 text-gray-200" value={filtroTipo} onChange={e => setFiltroTipo(e.target.value)}>
          <option value="">Todos tipos</option>
          {TIPOS_OPCOES.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select className="bg-gray-900 border border-gray-800 rounded-lg px-2 py-2 text-gray-200" value={filtroStatus} onChange={e => setFiltroStatus(e.target.value)}>
          <option value="">Todos status</option>
          {STATUS_OPCOES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
        {feedback && <span className="text-green-400 font-semibold animate-fade-in">{feedback}</span>}
      </div>
      {filtrados.length === 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-xl p-6 flex flex-col items-center justify-center min-h-[180px]">
          <FaBriefcase className="text-5xl text-gray-700 mb-4" />
          <div className="text-gray-400 text-center text-lg font-medium">
            Nenhum workspace encontrado.<br />
            <span className="text-gray-500 text-base">Use a busca ou clique em <b>"Novo Workspace"</b> para adicionar!</span>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtrados.map(w => (
            <div key={w.id} className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-5 flex items-center gap-4 relative group">
              <FaBriefcase className="text-3xl text-green-400" />
              <div className="flex-1 min-w-0">
                <div className="font-bold text-lg text-white truncate">{w.nome}</div>
                <div className="text-sm text-gray-400 truncate">{w.descricao}</div>
                <div className="text-xs mt-1 px-2 py-0.5 rounded bg-green-900/60 text-green-200 inline-block font-semibold">Tipo: {w.tipo}</div>
                <div className="text-xs mt-1 px-2 py-0.5 rounded bg-gray-800/60 text-gray-300 inline-block font-semibold">Status: 
                  <select className={`bg-transparent font-bold ${w.status === "ativo" ? "text-green-400" : "text-gray-400"}`} value={w.status} onChange={e => handleStatusChange(w.id, e.target.value)}>
                    {STATUS_OPCOES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                  </select>
                </div>
              </div>
              <button className="p-2 rounded-full hover:bg-blue-900/30 focus:bg-blue-900/40 text-blue-400 transition" aria-label="Ver detalhes" onClick={() => setModalDetalhe(w)}><FaEye /></button>
              <button className="p-2 rounded-full hover:bg-green-900/30 focus:bg-green-900/40 text-green-400 transition" aria-label="Editar workspace" onClick={() => setModalEditar(w)}><FaEdit /></button>
              <button className="p-2 rounded-full hover:bg-red-900/30 focus:bg-red-900/40 text-red-400 transition ml-1" aria-label="Excluir workspace" onClick={() => setModalExcluir(w)}><FaTrashAlt /></button>
            </div>
          ))}
        </div>
      )}
      {totalPaginas > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
          {Array.from({ length: totalPaginas }).map((_, i) => (
            <button
              key={i}
              className={`px-3 py-1 rounded-lg font-bold text-sm ${pagina === i + 1 ? 'bg-green-700 text-white' : 'bg-gray-800 text-gray-300'} transition`}
              onClick={() => setPagina(i + 1)}
              aria-label={`Ir para página ${i + 1}`}
            >{i + 1}</button>
          ))}
        </div>
      )}
      {/* Modal Novo Workspace */}
      {modalNovo && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <form className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-sm w-full flex flex-col gap-4" onSubmit={handleNovoWorkspace}>
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoNome} onChange={e => setNovoNome(e.target.value)} required placeholder="Nome do workspace" />
            {erroWorkspace && <span className="text-red-400 text-sm font-semibold">{erroWorkspace}</span>}
            <textarea className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoDescricao} onChange={e => setNovoDescricao(e.target.value)} required placeholder="Descrição" />
            <select className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoTipo} onChange={e => setNovoTipo(e.target.value)}>
              {TIPOS_OPCOES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <select className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoStatus} onChange={e => setNovoStatus(e.target.value)}>
              {STATUS_OPCOES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
            </select>
            <div className="flex flex-col gap-2">
              <label className="text-xs text-green-300 cursor-pointer hover:underline">
                Avatar
                <input type="file" accept="image/*" className="hidden" onChange={e => {
                  const file = e.target.files[0];
                  if (file) {
                    const url = URL.createObjectURL(file);
                    setNovoAvatar(url);
                  }
                }} />
              </label>
              {novoAvatar && <img src={novoAvatar} alt="Avatar" className="w-16 h-16 rounded-full object-cover border-2 border-green-500 mx-auto" />}
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs text-green-300">Projetos</label>
              <select multiple className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoProjetos} onChange={e => setNovoProjetos(Array.from(e.target.selectedOptions, opt => opt.value))}>
                {projetos.map((p: any) => <option key={p.id} value={p.id}>{p.nome}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs text-green-300">Equipes</label>
              <select multiple className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoEquipes} onChange={e => setNovoEquipes(Array.from(e.target.selectedOptions, opt => opt.value))}>
                {equipes.map((eq: any) => <option key={eq.id} value={eq.id}>{eq.nome}</option>)}
              </select>
            </div>
            <textarea className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoComentario} onChange={e => setNovoComentario(e.target.value)} placeholder="Comentário inicial (mock)" />
            <div className="flex gap-3 mt-2">
              <button type="button" className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalNovo(false)}>Cancelar</button>
              <button type="submit" className="flex-1 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold transition">Criar</button>
            </div>
          </form>
        </div>
      )}
      {/* Modal Editar Workspace */}
      {modalEditar && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <form className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-sm w-full flex flex-col gap-4" onSubmit={handleEditarWorkspace}>
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={modalEditar.nome} onChange={e => setModalEditar({ ...modalEditar, nome: e.target.value })} required placeholder="Nome do workspace" />
            <textarea className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={modalEditar.descricao} onChange={e => setModalEditar({ ...modalEditar, descricao: e.target.value })} required placeholder="Descrição" />
            <select className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={modalEditar.tipo} onChange={e => setModalEditar({ ...modalEditar, tipo: e.target.value })}>
              {TIPOS_OPCOES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <select className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={modalEditar.status} onChange={e => setModalEditar({ ...modalEditar, status: e.target.value })}>
              {STATUS_OPCOES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
            </select>
            <div className="flex gap-3 mt-2">
              <button type="button" className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalEditar(null)}>Cancelar</button>
              <button type="submit" className="flex-1 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold transition">Salvar</button>
            </div>
          </form>
        </div>
      )}
      {/* Modal Excluir Workspace */}
      {modalExcluir && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-xs w-full flex flex-col items-center">
            <FaBriefcase className="text-5xl text-red-400 mb-2" />
            <div className="text-lg font-bold text-white mb-2">Excluir workspace?</div>
            <div className="text-gray-300 text-center mb-4">Tem certeza que deseja excluir <b>{modalExcluir.nome}</b>?</div>
            <div className="flex gap-3 w-full">
              <button className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalExcluir(null)}>Cancelar</button>
              <button className="flex-1 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold transition" onClick={() => handleExcluirWorkspace(modalExcluir.id)}>Excluir</button>
            </div>
          </div>
        </div>
      )}
      {/* Modal Detalhe Workspace */}
      {modalDetalhe && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
            {modalDetalhe.avatar ? (
              <img src={modalDetalhe.avatar} alt="Avatar" className="w-16 h-16 rounded-full object-cover border-2 border-green-500 mb-2" />
            ) : (
              <FaBriefcase className="text-5xl text-green-400 mb-2" />
            )}
            <div className="font-bold text-lg text-white">{modalDetalhe.nome}</div>
            <div className="text-sm text-gray-400 mb-2">{modalDetalhe.descricao}</div>
            <div className="text-xs px-2 py-0.5 rounded bg-green-900/60 text-green-200 inline-block font-semibold mb-1">Tipo: {modalDetalhe.tipo}</div>
            <div className="text-xs px-2 py-0.5 rounded bg-gray-800/60 text-gray-300 inline-block font-semibold mb-1">Status: {modalDetalhe.status}</div>
            <div className="w-full mt-2">
              <div className="font-bold text-sm text-gray-300 mb-2">Projetos:</div>
              <div className="flex flex-col gap-2">
                {modalDetalhe.projetos && modalDetalhe.projetos.length > 0 ? (
                  modalDetalhe.projetos.map(pid => (
                    <div key={pid} className="text-xs text-gray-200 bg-gray-800 rounded p-2">
                      {projetos.find((p: any) => p.id === pid)?.nome || pid}
                    </div>
                  ))
                ) : (
                  <span className="text-gray-500 text-xs">Nenhum projeto.</span>
                )}
              </div>
            </div>
            <div className="w-full mt-2">
              <div className="font-bold text-sm text-gray-300 mb-2">Equipes:</div>
              <div className="flex flex-col gap-2">
                {modalDetalhe.equipes && modalDetalhe.equipes.length > 0 ? (
                  modalDetalhe.equipes.map(eid => (
                    <div key={eid} className="text-xs text-gray-200 bg-gray-800 rounded p-2">
                      {equipes.find((eq: any) => eq.id === eid)?.nome || eid}
                    </div>
                  ))
                ) : (
                  <span className="text-gray-500 text-xs">Nenhuma equipe.</span>
                )}
              </div>
            </div>
            <div className="w-full mt-2">
              <div className="font-bold text-sm text-gray-300 mb-2">Histórico:</div>
              <div className="flex flex-col gap-2">
                {modalDetalhe.historico && modalDetalhe.historico.length > 0 ? (
                  modalDetalhe.historico.map((h, idx) => (
                    <div key={idx} className="text-xs text-gray-200 bg-gray-800 rounded p-2">
                      <span className="font-semibold">{h.data}:</span> {h.texto}
                    </div>
                  ))
                ) : (
                  <span className="text-gray-500 text-xs">Nenhum comentário.</span>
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
