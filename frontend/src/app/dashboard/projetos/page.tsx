"use client";
import { FaFolder, FaFolderPlus, FaFolderOpen, FaTrashAlt, FaEdit, FaSearch, FaEye, FaPaperclip } from "react-icons/fa";
import { useState } from "react";

// Removido mocks. Projetos serão buscados do backend.

type Projeto = {
  id: number;
  nome: string;
  descricao: string;
  status: string;
  equipeId: number | null;
  anexo?: string;
  dataCriacao?: string;
  historico?: { texto: string; data: string }[];
};

export default function ProjetosPage() {
  const [projetos, setProjetos] = useState<Projeto[]>([]);
    // Busca projetos reais do backend
    React.useEffect(() => {
      async function fetchProjetos() {
        try {
          const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/project`, {
            headers: { Authorization: token ? `Bearer ${token}` : '' }
          });
          if (res.ok) {
            const data = await res.json();
            setProjetos(Array.isArray(data) ? data : []);
          } else {
            setFeedback('Erro ao buscar projetos');
          }
        } catch (err) {
          setFeedback('Erro ao buscar projetos');
        }
      }
      fetchProjetos();
    }, []);
  function handleStatusChange(id: number, status: string) {
    setProjetos(p => p.map(proj => proj.id === id ? { ...proj, status } : proj));
  }
  const [busca, setBusca] = useState("");
  const [pagina, setPagina] = useState(1);
  const porPagina = 4;
  const [modalNovo, setModalNovo] = useState(false);
  const [modalEditar, setModalEditar] = useState<Projeto | null>(null);
  const [modalExcluir, setModalExcluir] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [erroProjeto, setErroProjeto] = useState("");
  const [novoNome, setNovoNome] = useState("");
  const [novoDescricao, setNovoDescricao] = useState("");
  const [novoEquipeId, setNovoEquipeId] = useState("");
  const [novoStatus, setNovoStatus] = useState("ativo");
  const [novoAnexo, setNovoAnexo] = useState("");
  const [novoComentario, setNovoComentario] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("");
  const [filtroEquipe, setFiltroEquipe] = useState("");
  const EQUIPES_MOCK = [
    { id: 1, nome: "Equipe Alpha" },
    { id: 2, nome: "Equipe Beta" },
    { id: 3, nome: "Equipe Gamma" },
  ];

  const STATUS_OPCOES = ["ativo", "concluído", "pausado"];

  let filtrados = projetos.filter(p =>
    p.nome.toLowerCase().includes(busca.toLowerCase()) ||
    p.descricao.toLowerCase().includes(busca.toLowerCase())
  );
  const totalPaginas = Math.ceil(filtrados.length / porPagina);
  filtrados = filtrados.slice((pagina - 1) * porPagina, pagina * porPagina);

  function handleNovoProjeto(e) {
    e.preventDefault();
    setErroProjeto("");
    if (novoNome.trim().length < 3) {
      setErroProjeto("O nome do projeto deve ter pelo menos 3 caracteres.");
      return;
    }
    if (projetos.some(p => p.nome.trim().toLowerCase() === novoNome.trim().toLowerCase())) {
      setErroProjeto("Já existe um projeto com esse nome.");
      return;
    }
    const dataCriacao = new Date().toISOString().slice(0, 10);
    const historico = novoComentario ? [{ texto: novoComentario, data: dataCriacao }] : [];
    setProjetos(p => [
      ...p,
      {
        id: p.length + 1,
        nome: novoNome,
        descricao: novoDescricao,
        status: novoStatus,
        equipeId: novoEquipeId ? parseInt(novoEquipeId) : null,
        anexo: novoAnexo,
        dataCriacao,
        historico,
      },
    ]);
    setModalNovo(false);
    setNovoNome("");
    setNovoDescricao("");
    setFeedback("Projeto criado com sucesso!");
    setTimeout(() => setFeedback("") , 2000);
  }

  function handleEditarProjeto(e) {
    e.preventDefault();
    if (!modalEditar) return;
    setProjetos(p =>
      p.map(pItem =>
        pItem.id === modalEditar.id ? { ...modalEditar } : pItem
      )
    );
    setModalEditar(null);
    setFeedback("Projeto editado com sucesso!");
    setTimeout(() => setFeedback("") , 2000);
  }

  function handleExcluirProjeto(id) {
    setProjetos(p => p.filter(proj => proj.id !== id));
    setModalExcluir(null);
    setFeedback("Projeto excluído com sucesso!");
    setTimeout(() => setFeedback("") , 2000);
  }

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <h1 className="text-2xl font-bold flex items-center gap-2"><FaFolder className="text-yellow-400" /> Projetos</h1>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-yellow-600 text-white font-semibold shadow hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          aria-label="Adicionar novo projeto"
          onClick={() => setModalNovo(true)}
        >
          <FaFolderPlus /> Novo Projeto
        </button>
      </div>
      <div className="mb-6 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <input
          type="text"
          className="w-full sm:w-80 bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-gray-200 focus:outline-none focus:border-yellow-500"
          placeholder="Buscar por nome ou descrição..."
          value={busca}
          onChange={e => setBusca(e.target.value)}
          aria-label="Buscar projetos"
        />
        <select className="bg-gray-900 border border-gray-800 rounded-lg px-2 py-2 text-gray-200" value={filtroStatus} onChange={e => setFiltroStatus(e.target.value)}>
          <option value="">Todos status</option>
          {STATUS_OPCOES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
        <select className="bg-gray-900 border border-gray-800 rounded-lg px-2 py-2 text-gray-200" value={filtroEquipe} onChange={e => setFiltroEquipe(e.target.value)}>
          <option value="">Todas equipes</option>
          {EQUIPES_MOCK.map(eq => <option key={eq.id} value={eq.id}>{eq.nome}</option>)}
        </select>
        {feedback && <span className="text-green-400 font-semibold animate-fade-in">{feedback}</span>}
      </div>
      {filtrados.length === 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-xl p-6 flex flex-col items-center justify-center min-h-[180px]">
          <FaFolderOpen className="text-5xl text-gray-700 mb-4" />
          <div className="text-gray-400 text-center text-lg font-medium">
            Nenhum projeto encontrado.<br />
            <span className="text-gray-500 text-base">Use a busca ou clique em <b>\"Novo Projeto\"</b> para adicionar!</span>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtrados.map(p => (
            <div key={p.id} className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-5 flex items-center gap-4 relative group">
              <FaFolder className="text-3xl text-yellow-400" />
              <div className="flex-1 min-w-0">
                <div className="font-bold text-lg text-white truncate">{p.nome}</div>
                <div className="text-sm text-gray-400 truncate">{p.descricao}</div>
                <div className="text-xs mt-1 px-2 py-0.5 rounded bg-yellow-900/60 text-yellow-200 inline-block font-semibold">Status: 
                  <select className={`bg-transparent font-bold ${p.status === "ativo" ? "text-green-400" : p.status === "concluído" ? "text-blue-400" : "text-orange-400"}`} value={p.status} onChange={e => handleStatusChange(p.id, e.target.value)}>
                    {STATUS_OPCOES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                  </select>
                </div>
                <div className="text-xs mt-1 px-2 py-0.5 rounded bg-blue-900/60 text-blue-200 inline-block font-semibold">Equipe: {p.equipeId ? EQUIPES_MOCK.find(eq => eq.id === p.equipeId)?.nome : "-"}</div>
                <div className="text-xs mt-1 px-2 py-0.5 rounded bg-gray-800/60 text-gray-300 inline-block font-semibold">Criado em: {p.dataCriacao || "-"}</div>
                {p.anexo && <div className="flex items-center gap-1 text-xs mt-1"><FaPaperclip /> <span>{p.anexo}</span></div>}
              </div>
              <button className="p-2 rounded-full hover:bg-blue-900/30 focus:bg-blue-900/40 text-blue-400 transition" aria-label="Ver detalhes" onClick={() => setModalDetalhe(p)}><FaEye /></button>
              <button className="p-2 rounded-full hover:bg-yellow-900/30 focus:bg-yellow-900/40 text-yellow-400 transition" aria-label="Editar projeto" onClick={() => setModalEditar(p)}><FaEdit /></button>
              <button className="p-2 rounded-full hover:bg-red-900/30 focus:bg-red-900/40 text-red-400 transition ml-1" aria-label="Excluir projeto" onClick={() => setModalExcluir(p)}><FaTrashAlt /></button>
            </div>
          ))}
        </div>
      )}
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
      {/* Modal Novo Projeto */}
      {modalNovo && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <form className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-sm w-full flex flex-col gap-4" onSubmit={handleNovoProjeto}>
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoNome} onChange={e => setNovoNome(e.target.value)} required placeholder="Nome do projeto" />
            {erroProjeto && <span className="text-red-400 text-sm font-semibold">{erroProjeto}</span>}
            <textarea className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoDescricao} onChange={e => setNovoDescricao(e.target.value)} required placeholder="Descrição" />
            <select className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoEquipeId} onChange={e => setNovoEquipeId(e.target.value)}>
              <option value="">Selecione a equipe</option>
              {EQUIPES_MOCK.map(eq => <option key={eq.id} value={eq.id}>{eq.nome}</option>)}
            </select>
            <select className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoStatus} onChange={e => setNovoStatus(e.target.value)}>
              {STATUS_OPCOES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
            </select>
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoAnexo} onChange={e => setNovoAnexo(e.target.value)} placeholder="Nome do arquivo (mock)" />
            <textarea className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoComentario} onChange={e => setNovoComentario(e.target.value)} placeholder="Comentário inicial (mock)" />
            <div className="flex gap-3 mt-2">
              <button type="button" className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalNovo(false)}>Cancelar</button>
              <button type="submit" className="flex-1 py-2 rounded-lg bg-yellow-600 hover:bg-yellow-700 text-white font-bold transition">Criar</button>
            </div>
          </form>
        </div>
      )}
      {/* Modal Editar Projeto */}
      {modalEditar && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <form className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-sm w-full flex flex-col gap-4" onSubmit={handleEditarProjeto}>
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={modalEditar.nome} onChange={e => setModalEditar({ ...modalEditar, nome: e.target.value })} required placeholder="Nome do projeto" />
            <textarea className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={modalEditar.descricao} onChange={e => setModalEditar({ ...modalEditar, descricao: e.target.value })} required placeholder="Descrição" />
            <div className="flex gap-3 mt-2">
              <button type="button" className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalEditar(null)}>Cancelar</button>
              <button type="submit" className="flex-1 py-2 rounded-lg bg-yellow-600 hover:bg-yellow-700 text-white font-bold transition">Salvar</button>
            </div>
          </form>
        </div>
      )}
      {/* Modal Excluir Projeto */}
      {modalExcluir && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-xs w-full flex flex-col items-center">
            <FaFolder className="text-5xl text-red-400 mb-2" />
            <div className="text-lg font-bold text-white mb-2">Excluir projeto?</div>
            <div className="text-gray-300 text-center mb-4">Tem certeza que deseja excluir <b>{modalExcluir.nome}</b>?</div>
            <div className="flex gap-3 w-full">
              <button className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalExcluir(null)}>Cancelar</button>
              <button className="flex-1 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold transition" onClick={() => handleExcluirProjeto(modalExcluir.id)}>Excluir</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
