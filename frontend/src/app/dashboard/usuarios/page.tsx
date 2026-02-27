"use client";
import { FaUserPlus, FaUsers, FaUserEdit, FaTrashAlt, FaUserCircle, FaEnvelope, FaCrown, FaSyncAlt, FaEye } from "react-icons/fa";
import { useState } from "react";
import Link from "next/link";

const PERFIS = ["admin", "usuario", "gestor", "convidado"];

type Usuario = {
  id: string | number;
  nome: string;
  email: string;
  perfil: string;
  avatar?: string | null;
};

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
    // Buscar usuários reais do backend
    React.useEffect(() => {
      async function fetchUsuarios() {
        try {
          const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/user`, {
            headers: { Authorization: token ? `Bearer ${token}` : '' }
          });
          if (!res.ok) throw new Error('Erro ao buscar usuários');
          const data = await res.json();
          const usuariosAdapted = Array.isArray(data) ? data.map((u: any) => ({
            id: u.id,
            nome: u.name || u.nome || '',
            email: u.email || '',
            perfil: u.role || u.perfil || '',
            avatar: u.avatar || null,
          })) : [];
          setUsuarios(usuariosAdapted);
        } catch (e) {
          setUsuarios([]);
        }
      }
      fetchUsuarios();
    }, []);
  const [busca, setBusca] = useState("");
  const [filtroPerfil, setFiltroPerfil] = useState("");
  const [modalExcluir, setModalExcluir] = useState(null);
  const [modalEditar, setModalEditar] = useState(null);
  const [modalDetalhe, setModalDetalhe] = useState(null);
  const [modalReset, setModalReset] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [pagina, setPagina] = useState(1);
  const porPagina = 6;

  // Filtro e busca
  let filtrados = usuarios.filter(u =>
    (u.nome.toLowerCase().includes(busca.toLowerCase()) ||
      u.email.toLowerCase().includes(busca.toLowerCase())) &&
    (filtroPerfil ? u.perfil === filtroPerfil : true)
  );
  const totalPaginas = Math.ceil(filtrados.length / porPagina);
  filtrados = filtrados.slice((pagina - 1) * porPagina, pagina * porPagina);

  async function handleExcluir(id) {
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/user/${id}`, {
        method: 'DELETE',
        headers: { Authorization: token ? `Bearer ${token}` : '' }
      });
      if (res.ok) {
        setUsuarios(us => us.filter(u => u.id !== id));
        setFeedback('Usuário excluído com sucesso!');
      } else {
        setFeedback('Erro ao excluir usuário.');
      }
    } catch {
      setFeedback('Erro de conexão.');
    }
    setModalExcluir(null);
    setTimeout(() => setFeedback(''), 2000);
  }

  async function handleEditarSubmit(e) {
    e.preventDefault();
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/user/${modalEditar.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify({
          name: modalEditar.nome,
          email: modalEditar.email,
          role: modalEditar.perfil
        })
      });
      if (res.ok) {
        setUsuarios(us => us.map(u => u.id === modalEditar.id ? { ...modalEditar } : u));
        setFeedback('Usuário editado com sucesso!');
      } else {
        setFeedback('Erro ao editar usuário.');
      }
    } catch {
      setFeedback('Erro de conexão.');
    }
    setModalEditar(null);
    setTimeout(() => setFeedback(''), 2000);
  }

  function handleAvatarChange(e) {
    const file = e.target.files[0];
    if (file && modalEditar) {
      const url = URL.createObjectURL(file);
      setModalEditar({ ...modalEditar, avatar: url });
    }
  }

  async function handleResetSenha(id) {
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/auth/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify({ userId: id })
      });
      if (res.ok) {
        setFeedback('Senha resetada com sucesso!');
      } else {
        setFeedback('Erro ao resetar senha.');
      }
    } catch {
      setFeedback('Erro de conexão.');
    }
    setModalReset(null);
    setTimeout(() => setFeedback(''), 2000);
  }

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <h1 className="text-2xl font-bold flex items-center gap-2"><FaUsers className="text-blue-400" /> Usuários</h1>
        <Link
          href="/dashboard/usuarios/novo"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 text-white font-semibold shadow hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
          aria-label="Adicionar novo usuário"
        >
          <FaUserPlus /> Novo Usuário
        </Link>
      </div>
      <div className="mb-6 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <input
          type="text"
          className="w-full sm:w-80 bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-gray-200 focus:outline-none focus:border-purple-500"
          placeholder="Buscar por nome ou e-mail..."
          value={busca}
          onChange={e => setBusca(e.target.value)}
          aria-label="Buscar usuários"
        />
        <select
          className="w-full sm:w-48 bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-gray-200 focus:outline-none focus:border-purple-500"
          value={filtroPerfil}
          onChange={e => setFiltroPerfil(e.target.value)}
          aria-label="Filtrar por perfil"
        >
          <option value="">Todos Perfis</option>
          {PERFIS.map(p => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
        </select>
        {feedback && <span className="text-green-400 font-semibold animate-fade-in">{feedback}</span>}
      </div>
      {filtrados.length === 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-xl p-6 flex flex-col items-center justify-center min-h-[260px]">
          <FaUsers className="text-6xl text-gray-700 mb-4" />
          <div className="text-gray-400 text-center text-lg font-medium">
            Nenhum usuário encontrado.<br />
            <span className="text-gray-500 text-base">Use a busca ou filtro, ou clique em <b>"Novo Usuário"</b> para adicionar!</span>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtrados.map(u => (
            <div key={u.id} className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-5 flex items-center gap-4 relative group">
              {u.avatar ? (
                <img src={u.avatar} alt="Avatar" className="w-12 h-12 rounded-full object-cover border-2 border-purple-500" />
              ) : (
                <FaUserCircle className="text-4xl text-blue-500" />
              )}
              <div className="flex-1 min-w-0">
                <div className="font-bold text-lg text-white truncate flex items-center gap-2">
                  {u.nome} {u.perfil === 'admin' && <FaCrown className="text-yellow-300" title="Administrador" />}
                </div>
                <div className="text-sm text-gray-400 truncate flex items-center gap-2"><FaEnvelope /> {u.email}</div>
                <div className="text-xs mt-1 px-2 py-0.5 rounded bg-blue-900/60 text-blue-200 inline-block font-semibold uppercase tracking-wide">{u.perfil}</div>
              </div>
              <button
                className="p-2 rounded-full hover:bg-purple-900/30 focus:bg-purple-900/40 text-purple-400 transition"
                aria-label="Editar usuário"
                onClick={() => setModalEditar(u)}
              >
                <FaUserEdit />
              </button>
              <button
                className="p-2 rounded-full hover:bg-red-900/30 focus:bg-red-900/40 text-red-400 transition ml-1"
                aria-label="Excluir usuário"
                onClick={() => setModalExcluir(u)}
              >
                <FaTrashAlt />
              </button>
              <button
                className="p-2 rounded-full hover:bg-blue-900/30 focus:bg-blue-900/40 text-blue-400 transition ml-1"
                aria-label="Ver detalhes"
                onClick={() => setModalDetalhe(u)}
              >
                <FaEye />
              </button>
              <button
                className="p-2 rounded-full hover:bg-yellow-900/30 focus:bg-yellow-900/40 text-yellow-400 transition ml-1"
                aria-label="Resetar senha"
                onClick={() => setModalReset(u)}
              >
                <FaSyncAlt />
              </button>
            </div>
          ))}
        </div>
      )}
      {/* Paginação */}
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
      {/* Modal de edição */}
      {modalEditar && (

        // Integração com backend já realizada

                <input type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
              </label>
            </div>
            <input type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={modalEditar.nome} onChange={e => setModalEditar({ ...modalEditar, nome: e.target.value })} required placeholder="Nome" />
            <input type="email" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={modalEditar.email} onChange={e => setModalEditar({ ...modalEditar, email: e.target.value })} required placeholder="E-mail" />
            <select className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={modalEditar.perfil} onChange={e => setModalEditar({ ...modalEditar, perfil: e.target.value })}>
              {PERFIS.map(p => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
            </select>
            <div className="flex gap-3 mt-2">
              <button type="button" className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalEditar(null)}>Cancelar</button>
              <button type="submit" className="flex-1 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-bold transition">Salvar</button>
            </div>
          </form>
        </div>
      )}
      {/* Modal de exclusão */}
      {modalExcluir && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-xs w-full flex flex-col items-center">
            <FaUserCircle className="text-5xl text-red-400 mb-2" />
            <div className="text-lg font-bold text-white mb-2">Excluir usuário?</div>
            <div className="text-gray-300 text-center mb-4">Tem certeza que deseja excluir <b>{modalExcluir.nome}</b>?</div>
            <div className="flex gap-3 w-full">
              <button className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalExcluir(null)}>Cancelar</button>
              <button className="flex-1 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold transition" onClick={() => handleExcluir(modalExcluir.id)}>Excluir</button>
            </div>
          </div>
        </div>
      )}
      {/* Modal de detalhes */}
      {modalDetalhe && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-sm w-full flex flex-col items-center gap-3">
            {modalDetalhe.avatar ? (
              <img src={modalDetalhe.avatar} alt="Avatar" className="w-16 h-16 rounded-full object-cover border-2 border-purple-500" />
            ) : (
              <FaUserCircle className="text-5xl text-blue-500" />
            )}
            <div className="font-bold text-lg text-white flex items-center gap-2">{modalDetalhe.nome} {modalDetalhe.perfil === 'admin' && <FaCrown className="text-yellow-300" />}</div>
            <div className="text-sm text-gray-400 flex items-center gap-2"><FaEnvelope /> {modalDetalhe.email}</div>
            <div className="text-xs mt-1 px-2 py-0.5 rounded bg-blue-900/60 text-blue-200 inline-block font-semibold uppercase tracking-wide">{modalDetalhe.perfil}</div>
            <div className="mt-2 text-xs text-gray-500">ID: {modalDetalhe.id}</div>
            <button className="mt-4 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalDetalhe(null)}>Fechar</button>
          </div>
        </div>
      )}
      {/* Modal de reset de senha */}
      {modalReset && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-xs w-full flex flex-col items-center">
            <FaSyncAlt className="text-5xl text-yellow-400 mb-2" />
            <div className="text-lg font-bold text-white mb-2">Resetar senha</div>
            <div className="text-gray-300 text-center mb-4">Deseja resetar a senha de <b>{modalReset.nome}</b>?<br />A senha será redefinida e enviada por e-mail.</div>
            <div className="flex gap-3 w-full">
              <button className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalReset(null)}>Cancelar</button>
              <button className="flex-1 py-2 rounded-lg bg-yellow-600 hover:bg-yellow-700 text-white font-bold transition" onClick={() => handleResetSenha(modalReset.id)}>Resetar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
