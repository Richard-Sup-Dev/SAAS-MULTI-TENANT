"use client";
import { FaUsers, FaUserPlus, FaUserEdit, FaTrashAlt, FaUserCircle, FaCrown, FaEye, FaTimes, FaSearch } from "react-icons/fa";
import Link from "next/link";
import { useState } from "react";

// Removido mocks. Equipes serão buscadas do backend.

type Equipe = {
  id: number;
  nome: string;
  descricao: string;
  avatar: string | null;
  membros: typeof USUARIOS_MOCK;
};

export default function EquipesPage() {
  const [equipes, setEquipes] = useState<Equipe[]>([]);
    // Busca equipes reais do backend
    React.useEffect(() => {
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
        } catch (err) {
          // Pode adicionar feedback de erro se desejar
        }
      }
      fetchEquipes();
    }, []);
  const [busca, setBusca] = useState("");
  const [pagina, setPagina] = useState(1);
  const porPagina = 4;
  const [modalNova, setModalNova] = useState(false);
  const [modalEditar, setModalEditar] = useState<Equipe | null>(null);
  const [modalExcluir, setModalExcluir] = useState<Equipe | null>(null);
  const [modalDetalhe, setModalDetalhe] = useState<Equipe | null>(null);
  const [modalMembros, setModalMembros] = useState<Equipe | null>(null);
  const [feedback, setFeedback] = useState("");
  const [erroEquipe, setErroEquipe] = useState("");
  const [novoNome, setNovoNome] = useState("");
  const [novoDescricao, setNovoDescricao] = useState("");
  const [novoAvatar, setNovoAvatar] = useState(null);
  const [buscaMembro, setBuscaMembro] = useState("");

  // Busca/filtro/paginação
  let filtradas = equipes.filter(e =>
    e.nome.toLowerCase().includes(busca.toLowerCase()) ||
    e.descricao.toLowerCase().includes(busca.toLowerCase())
  );
  const totalPaginas = Math.ceil(filtradas.length / porPagina);
  filtradas = filtradas.slice((pagina - 1) * porPagina, pagina * porPagina);

  function handleNovaEquipe(e) {
    e.preventDefault();
    setErroEquipe("");
    if (novoNome.trim().length < 3) {
      setErroEquipe("O nome da equipe deve ter pelo menos 3 caracteres.");
      return;
    }
    if (equipes.some(eq => eq.nome.trim().toLowerCase() === novoNome.trim().toLowerCase())) {
      setErroEquipe("Já existe uma equipe com esse nome.");
      return;
    }
    setEquipes(eq => [
      ...eq,
      {
        id: eq.length + 1,
        nome: novoNome,
        descricao: novoDescricao,
        avatar: novoAvatar,
        membros: [],
      },
    ]);
    setModalNova(false);
    setNovoNome("");
    setNovoDescricao("");
    setNovoAvatar(null);
    setFeedback("Equipe criada com sucesso!");
    setTimeout(() => setFeedback("") , 2000);
  }

  function handleEditarEquipe(e) {
    e.preventDefault();
    setEquipes(eq =>
      eq.map(eqItem =>
        eqItem.id === modalEditar?.id ? { ...modalEditar } : eqItem
      )
    );
    setModalEditar(null);
    setFeedback("Equipe editada com sucesso!");
    setTimeout(() => setFeedback(""), 2000);
  }

  function handleExcluirEquipe(id) {
    setEquipes(eq => eq.filter(e => e.id !== id));
    setModalExcluir(null);
    setFeedback("Equipe excluída com sucesso!");
    setTimeout(() => setFeedback(""), 2000);
  }

  function handleAvatarChange(e, setter) {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setter(url);
    }
  }

  function handleAddMembro(equipeId, usuario) {
    setEquipes(eq => eq.map(eqItem => eqItem.id === equipeId ? {
      ...eqItem,
      membros: [...eqItem.membros, usuario],
    } : eqItem));
    setModalMembros(null);
    setFeedback("Membro adicionado!");
    setTimeout(() => setFeedback(""), 2000);
  }

  function handleRemoveMembro(equipeId, usuarioId) {
    setEquipes(eq => eq.map(eqItem => eqItem.id === equipeId ? {
      ...eqItem,
      membros: eqItem.membros.filter(m => m.id !== usuarioId),
    } : eqItem));
    setFeedback("Membro removido!");
    setTimeout(() => setFeedback(""), 2000);
  }

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <h1 className="text-2xl font-bold flex items-center gap-2"><FaUsers className="text-blue-400" /> Equipes</h1>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 text-white font-semibold shadow hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
          aria-label="Adicionar nova equipe"
          onClick={() => setModalNova(true)}
        >
          <FaUserPlus /> Nova Equipe
        </button>
      </div>
      <div className="mb-6 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <input
          type="text"
          className="w-full sm:w-80 bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-gray-200 focus:outline-none focus:border-purple-500"
          placeholder="Buscar por nome ou descrição..."
          value={busca}
          onChange={e => setBusca(e.target.value)}
          aria-label="Buscar equipes"
        />
        {feedback && <span className="text-green-400 font-semibold animate-fade-in">{feedback}</span>}
      </div>
      {filtradas.length === 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-xl p-6 flex flex-col items-center justify-center min-h-[180px]">
          <FaUsers className="text-5xl text-gray-700 mb-4" />
          <div className="text-gray-400 text-center text-lg font-medium">
            Nenhuma equipe encontrada.<br />
            <span className="text-gray-500 text-base">Use a busca ou clique em <b>"Nova Equipe"</b> para adicionar!</span>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtradas.map(e => (
            <div key={e.id} className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-5 flex items-center gap-4 relative group">
              {e.avatar ? (
                <img src={e.avatar} alt="Avatar" className="w-12 h-12 rounded-full object-cover border-2 border-purple-500" />
              ) : (
                <FaUsers className="text-3xl text-blue-500" />
              )}
              <div className="flex-1 min-w-0">
                <div className="font-bold text-lg text-white truncate">{e.nome}</div>
                <div className="text-sm text-gray-400 truncate">{e.descricao}</div>
                <div className="text-xs mt-1 px-2 py-0.5 rounded bg-blue-900/60 text-blue-200 inline-block font-semibold">Membros: {e.membros.length}</div>
              </div>
                <div className="flex flex-row gap-2 items-center ml-2">
                  <button className="w-11 h-11 flex items-center justify-center rounded-2xl bg-blue-900/10 hover:bg-blue-400/20 text-blue-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-300 shadow-sm" aria-label="Ver detalhes" onClick={() => setModalDetalhe(e)}>
                    <FaEye />
                  </button>
                  <button className="w-11 h-11 flex items-center justify-center rounded-2xl bg-purple-900/10 hover:bg-purple-400/20 text-purple-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-purple-300 shadow-sm" aria-label="Editar equipe" onClick={() => setModalEditar(e)}>
                    <FaUserEdit />
                  </button>
                  <button className="w-11 h-11 flex items-center justify-center rounded-2xl bg-red-600/10 hover:bg-red-600/30 text-red-500 font-bold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-red-300 border-2 border-red-300 shadow-sm" aria-label="Excluir equipe" onClick={() => setModalExcluir(e)}>
                    <FaTrashAlt />
                  </button>
                  <button className="w-11 h-11 flex items-center justify-center rounded-2xl bg-green-900/10 hover:bg-green-400/20 text-green-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-green-300 shadow-sm" aria-label="Gerenciar membros" onClick={() => setModalMembros(e)}>
                    <FaUsers />
                  </button>
                </div>
            </div>
          ))}
        </div>
      )}
      {/* Paginação mock */}
      {totalPaginas > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
          {Array.from({ length: totalPaginas }).map((_, i) => (
            <button
              key={i}
              className={`px-3 py-1 rounded-lg font-bold text-sm ${pagina === i + 1 ? 'bg-purple-700 text-white' : 'bg-gray-800 text-gray-300'} transition`}
              onClick={() => setPagina(i + 1)}
              aria-label={`Ir para página ${i + 1}`}
            >{i + 1}</button>
          ))}
        </div>
      )}
      {/* Modal Nova Equipe */}
      {modalNova && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <form className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-sm w-full flex flex-col gap-4" onSubmit={handleNovaEquipe}>
            <div className="flex flex-col items-center gap-2 mb-2">
              {novoAvatar ? (
                <img src={novoAvatar} alt="Avatar" className="w-16 h-16 rounded-full object-cover border-2 border-purple-500" />
              ) : (
                <FaUsers className="text-5xl text-blue-500" />
              )}
              <label className="text-xs text-purple-300 cursor-pointer hover:underline">
                Trocar avatar
                <input type="file" accept="image/*" className="hidden" onChange={e => handleAvatarChange(e, setNovoAvatar)} />
              </label>
            </div>
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoNome} onChange={e => setNovoNome(e.target.value)} required placeholder="Nome da equipe" />
            {erroEquipe && <span className="text-red-400 text-sm font-semibold">{erroEquipe}</span>}
            <textarea className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={novoDescricao} onChange={e => setNovoDescricao(e.target.value)} required placeholder="Descrição" />
            <div className="flex gap-3 mt-2">
              <button type="button" className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalNova(false)}>Cancelar</button>
              <button type="submit" className="flex-1 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-bold transition">Criar</button>
            </div>
          </form>
        </div>
      )}
      {/* Modal Editar Equipe */}
      {modalEditar && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <form className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-sm w-full flex flex-col gap-4" onSubmit={handleEditarEquipe}>
            <div className="flex flex-col items-center gap-2 mb-2">
              {modalEditar.avatar ? (
                <img src={modalEditar.avatar} alt="Avatar" className="w-16 h-16 rounded-full object-cover border-2 border-purple-500" />
              ) : (
                <FaUsers className="text-5xl text-blue-500" />
              )}
              <label className="text-xs text-purple-300 cursor-pointer hover:underline">
                Trocar avatar
                <input type="file" accept="image/*" className="hidden" onChange={e => handleAvatarChange(e, avatar => setModalEditar({ ...modalEditar, avatar }))} />
              </label>
            </div>
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={modalEditar.nome} onChange={e => setModalEditar({ ...modalEditar, nome: e.target.value })} required placeholder="Nome da equipe" />
            <textarea className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={modalEditar.descricao} onChange={e => setModalEditar({ ...modalEditar, descricao: e.target.value })} required placeholder="Descrição" />
            <div className="flex gap-3 mt-2">
              <button type="button" className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalEditar(null)}>Cancelar</button>
              <button type="submit" className="flex-1 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-bold transition">Salvar</button>
            </div>
          </form>
        </div>
      )}
      {/* Modal Excluir Equipe */}
      {modalExcluir && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-xs w-full flex flex-col items-center">
            <FaUsers className="text-5xl text-red-400 mb-2" />
            <div className="text-lg font-bold text-white mb-2">Excluir equipe?</div>
            <div className="text-gray-300 text-center mb-4">Tem certeza que deseja excluir <b>{modalExcluir.nome}</b>?</div>
            <div className="flex gap-3 w-full">
              <button className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalExcluir(null)}>Cancelar</button>
              <button className="flex-1 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold transition" onClick={() => handleExcluirEquipe(modalExcluir.id)}>Excluir</button>
            </div>
          </div>
        </div>
      )}
      {/* Modal Detalhe Equipe */}
      {modalDetalhe && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
            {modalDetalhe.avatar ? (
              <img src={modalDetalhe.avatar} alt="Avatar" className="w-16 h-16 rounded-full object-cover border-2 border-purple-500" />
            ) : (
              <FaUsers className="text-5xl text-blue-500" />
            )}
            <div className="font-bold text-lg text-white">{modalDetalhe.nome}</div>
            <div className="text-sm text-gray-400">{modalDetalhe.descricao}</div>
            <div className="text-xs mt-1 px-2 py-0.5 rounded bg-blue-900/60 text-blue-200 inline-block font-semibold">Membros: {modalDetalhe.membros.length}</div>
            <div className="w-full mt-4">
              <div className="font-bold text-sm text-gray-300 mb-2">Membros:</div>
              <div className="flex flex-col gap-2">
                {modalDetalhe.membros.length === 0 ? (
                  <span className="text-gray-500 text-xs">Nenhum membro.</span>
                ) : (
                  modalDetalhe.membros.map(m => (
                    <div key={m.id} className="flex items-center gap-2 text-sm text-gray-200">
                      {m.avatar ? (
                        <img src={m.avatar} alt="Avatar" className="w-7 h-7 rounded-full object-cover border-2 border-purple-500" />
                      ) : (
                        <FaUserCircle className="text-lg text-blue-400" />
                      )}
                      <span>{m.nome}</span>
                      {m.papel === "admin" && <FaCrown className="text-yellow-300" />}
                      <span className="text-xs text-gray-400 ml-2">{m.papel}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
            <button className="mt-4 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalDetalhe(null)}>Fechar</button>
          </div>
        </div>
      )}
      {/* Modal Gerenciar Membros */}
      {modalMembros && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
            <div className="font-bold text-lg text-white mb-2">Gerenciar membros de {modalMembros.nome}</div>
            <div className="w-full mb-2 flex gap-2 items-center">
              <FaSearch className="text-gray-400" />
              <input
                type="text"
                className="w-full rounded-lg bg-gray-800 border border-gray-700 px-3 py-1 text-gray-200"
                placeholder="Buscar usuário para adicionar..."
                value={buscaMembro}
                onChange={e => setBuscaMembro(e.target.value)}
              />
            </div>
            <div className="w-full flex flex-col gap-2 mb-4">
              {USUARIOS_MOCK.filter(u =>
                u.nome.toLowerCase().includes(buscaMembro.toLowerCase()) &&
                !modalMembros.membros.some(m => m.id === u.id)
              ).map(u => (
                <button key={u.id} className="flex items-center gap-2 px-3 py-2 rounded bg-gray-800 text-gray-200 hover:bg-purple-700 transition" onClick={() => handleAddMembro(modalMembros.id, u)}>
                  {u.avatar ? (
                    <img src={u.avatar} alt="Avatar" className="w-7 h-7 rounded-full object-cover border-2 border-purple-500" />
                  ) : (
                    <FaUserCircle className="text-lg text-blue-400" />
                  )}
                  <span>{u.nome}</span>
                  <span className="text-xs text-gray-400 ml-2">{u.papel}</span>
                  <span className="ml-auto text-xs text-purple-300">Adicionar</span>
                </button>
              ))}
              {USUARIOS_MOCK.filter(u =>
                u.nome.toLowerCase().includes(buscaMembro.toLowerCase()) &&
                !modalMembros.membros.some(m => m.id === u.id)
              ).length === 0 && (
                <span className="text-gray-500 text-xs">Nenhum usuário disponível.</span>
              )}
            </div>
            <div className="w-full">
              <div className="font-bold text-sm text-gray-300 mb-2">Membros atuais:</div>
              <div className="flex flex-col gap-2">
                {modalMembros.membros.length === 0 ? (
                  <span className="text-gray-500 text-xs">Nenhum membro.</span>
                ) : (
                  modalMembros.membros.map(m => (
                    <div key={m.id} className="flex items-center gap-2 text-sm text-gray-200">
                      {m.avatar ? (
                        <img src={m.avatar} alt="Avatar" className="w-7 h-7 rounded-full object-cover border-2 border-purple-500" />
                      ) : (
                        <FaUserCircle className="text-lg text-blue-400" />
                      )}
                      <span>{m.nome}</span>
                      {m.papel === "admin" && <FaCrown className="text-yellow-300" />}
                      <span className="text-xs text-gray-400 ml-2">{m.papel}</span>
                      <button className="ml-auto px-2 py-1 rounded bg-red-700 text-white text-xs hover:bg-red-800 transition" onClick={() => handleRemoveMembro(modalMembros.id, m.id)}><FaTimes /></button>
                    </div>
                  ))
                )}
              </div>
            </div>
            <button className="mt-4 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalMembros(null)}>Fechar</button>
          </div>
        </div>
      )}
    </div>
  );
}
