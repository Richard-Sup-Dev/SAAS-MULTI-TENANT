
"use client";
import React, { useState, useEffect } from 'react';
import { FaShieldAlt, FaInfoCircle, FaUserLock, FaKey, FaCheckCircle, FaExclamationTriangle, FaHistory, FaPlus, FaEdit, FaTrash, FaSort } from 'react-icons/fa';

type Politica = {
  id: number;
  tipo: string;
  status: 'Ativo' | 'Inativo';
  descricao: string;
  historico: string[];
};

type ModalState = {
  open: boolean;
  item: Politica | null;
  mode: 'detalhes' | 'edit' | 'create' | null;
};

// Removido mocks. Políticas de segurança serão buscadas do backend.
        const [politicas, setPoliticas] = useState<Politica[]>([]);
        // Busca políticas reais do backend
        useEffect(() => {
          async function fetchPoliticas() {
            try {
              const token = localStorage.getItem('token');
              const res = await fetch('http://localhost:4000/security-policies', {
                headers: { Authorization: `Bearer ${token}` }
              });
              if (res.ok) {
                const data = await res.json();
                setPoliticas(data);
              }
            } catch (err) {
              // Pode adicionar feedback de erro se desejar
            }
          }
          fetchPoliticas();
        }, []);
      tipo: 'Política de Backup',
      status: 'Ativo',
      descricao: 'Backup automático diário (com retenção de 30 dias) e semanal completo (retenção 90 dias).',
      historico: ['Criada em 22/11/2024', 'Teste de restauração bem-sucedido em 05/02/2025'],
    },
    {
      id: 4,
      tipo: 'Bloqueio após tentativas',
      status: 'Ativo',
      descricao: 'Bloqueia conta temporariamente após 5 tentativas falhas em 15 minutos.',
      historico: ['Ativada em 12/12/2025'],
    },
  ]), MOCK_API_DELAY));
}

export default function SegurancaDashboard() {
  const [policys, setPolicys] = useState<Politica[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busca, setBusca] = useState('');
  const [filtroStatus, setFiltroStatus] = useState('');
  const [modal, setModal] = useState<ModalState>({ open: false, item: null, mode: null });
  const [page, setPage] = useState(1);
  const [pageSize] = useState(3);
  const [sortField, setSortField] = useState<'tipo' | 'status'>('tipo');
  const [sortAsc, setSortAsc] = useState(true);

  // CRUD
  const [editItem, setEditItem] = useState<Politica | null>(null);
  const [form, setForm] = useState({ tipo: '', status: 'Ativo', descricao: '', historico: [] as string[] });

  useEffect(() => {
    setLoading(true);
    fetchMockPolicys()
      .then(data => {
        setPolicys(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Erro ao carregar políticas.');
        setLoading(false);
      });
  }, []);

  // Filtros, busca, ordenação
  const policysFiltradas = policys
    .filter(item => {
      const termo = busca.toLowerCase();
      const buscaMatch = item.tipo.toLowerCase().includes(termo) || item.descricao.toLowerCase().includes(termo);
      const statusMatch = filtroStatus ? item.status === filtroStatus : true;
      return buscaMatch && statusMatch;
    })
    .sort((a, b) => {
      if (sortField === 'tipo') {
        return sortAsc ? a.tipo.localeCompare(b.tipo) : b.tipo.localeCompare(a.tipo);
      } else {
        return sortAsc ? a.status.localeCompare(b.status) : b.status.localeCompare(a.status);
      }
    });

  // Paginação
  const totalPages = Math.ceil(policysFiltradas.length / pageSize);
  const paginated = policysFiltradas.slice((page - 1) * pageSize, page * pageSize);

  // CRUD handlers
  function openCreateModal() {
    setForm({ tipo: '', status: 'Ativo', descricao: '', historico: [] });
    setModal({ open: true, item: null, mode: 'create' });
  }
  function openEditModal(item: Politica) {
    setForm({ tipo: item.tipo, status: item.status, descricao: item.descricao, historico: item.historico });
    setEditItem(item);
    setModal({ open: true, item, mode: 'edit' });
  }
  function openDetalhesModal(item: Politica) {
    setModal({ open: true, item, mode: 'detalhes' });
  }
  function closeModal() {
    setModal({ open: false, item: null, mode: null });
    setEditItem(null);
  }
  function handleCreate() {
    const newItem: Politica = {
      id: policys.length ? Math.max(...policys.map(p => p.id)) + 1 : 1,
      tipo: form.tipo,
      status: form.status as 'Ativo' | 'Inativo',
      descricao: form.descricao,
      historico: [
        `Criada em ${new Date().toLocaleDateString()}`,
        ...form.historico
      ],
    };
    setPolicys([...policys, newItem]);
    closeModal();
  }
  function handleEdit() {
    if (!editItem) return;
    setPolicys(policys.map(p => p.id === editItem.id ? {
      ...editItem,
      tipo: form.tipo,
      status: form.status as 'Ativo' | 'Inativo',
      descricao: form.descricao,
      historico: [
        `Editada em ${new Date().toLocaleDateString()}`,
        ...form.historico
      ],
    } : p));
    closeModal();
  }
  function handleDelete(id: number) {
    setPolicys(policys.filter(p => p.id !== id));
    closeModal();
  }

  // Alinhamento, design, acessibilidade
  return (
    <div className="w-full flex flex-col items-center py-10 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 min-h-screen">
      <div className="w-full max-w-4xl flex flex-col items-center mb-8 mx-auto">
        <h1 className="text-3xl font-bold flex items-center gap-2 text-white drop-shadow-sm mb-4">
          <FaShieldAlt className="text-green-400" /> Segurança
          <a href="https://docs.seguranca.mock" target="_blank" rel="noopener" className="ml-2 text-gray-400 hover:text-green-400" title="Documentação de segurança"><FaInfoCircle /></a>
        </h1>
        {MOCK_USER_ROLE === 'admin' && (
          <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-green-600 text-white font-semibold shadow-lg hover:bg-green-700 active:scale-95 transition-all focus:ring-2 focus:ring-green-400 mb-2" onClick={openCreateModal}><FaPlus /> Nova política</button>
        )}
      </div>
      {/* Filtros avançados */}
      <div className="w-full max-w-4xl flex flex-col md:flex-row gap-4 mb-6 mx-auto items-center justify-between">
        <div className="flex-1 flex gap-2">
          <div className="relative w-full max-w-xs">
            <input
              type="text"
              className="pl-4 pr-4 py-2 rounded-full bg-gray-800 border border-gray-700 text-gray-200 w-full shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400 transition-all duration-150"
              placeholder="Buscar política ou descrição..."
              value={busca}
              onChange={e => setBusca(e.target.value)}
              aria-label="Buscar política"
              title="Digite para filtrar políticas"
            />
          </div>
          <select className="rounded-full bg-gray-800 border border-gray-700 text-gray-200 px-4 py-2 shadow-sm focus:ring-2 focus:ring-green-400" value={filtroStatus} onChange={e => setFiltroStatus(e.target.value)} aria-label="Filtrar por status">
            <option value="">Status</option>
            <option value="Ativo">Ativo</option>
            <option value="Inativo">Inativo</option>
          </select>
        </div>
        <div className="text-gray-400 text-sm mt-2 md:mt-0 font-medium">{policys.length} políticas no total | {policysFiltradas.length} exibidas</div>
      </div>
      {/* Loading e erro */}
      {loading && <div className="flex items-center justify-center w-full py-10"><span className="animate-spin mr-2">🔄</span> <span className="text-gray-300">Carregando...</span></div>}
      {error && <div className="text-red-500 font-semibold w-full text-center py-4">{error}</div>}
      {/* Tabela */}
      {!loading && !error && (
        <div className="w-full max-w-5xl bg-gray-950 border border-gray-900 rounded-3xl shadow-2xl p-8 flex flex-col gap-6 items-center mx-auto">
          <div className="overflow-x-auto w-full">
            {/* Mobile: cards */}
            <div className="block md:hidden">
              {paginated.map(item => (
                <div key={item.id} className="rounded-2xl bg-gray-900 border border-gray-800 shadow-md mb-4 p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2 mb-2">
                    <FaKey className="text-blue-400" />
                    <span className="font-bold text-white text-base">{item.tipo}</span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 w-fit ${item.status === 'Ativo' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'} shadow-sm`}>
                    {item.status === 'Ativo' ? <FaCheckCircle className="text-white" /> : <FaExclamationTriangle className="text-white" />} {item.status}
                  </span>
                  <div className="text-gray-100 text-sm mb-2">{item.descricao}</div>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 rounded bg-blue-700 text-white text-xs hover:bg-blue-800 active:scale-95 transition flex items-center gap-1 font-semibold shadow-sm focus:ring-2 focus:ring-blue-400" onClick={() => openDetalhesModal(item)}><FaHistory /> Detalhes</button>
                    {MOCK_USER_ROLE === 'admin' && (
                      <>
                        <button className="px-3 py-1 rounded bg-yellow-600 text-white text-xs hover:bg-yellow-700 active:scale-95 transition flex items-center gap-1 font-semibold shadow-sm focus:ring-2 focus:ring-yellow-400" onClick={() => openEditModal(item)}><FaEdit /> Editar</button>
                        <button className="px-3 py-1 rounded bg-red-600 text-white text-xs hover:bg-red-700 active:scale-95 transition flex items-center gap-1 font-semibold shadow-sm focus:ring-2 focus:ring-red-400" onClick={() => setModal({ open: true, item, mode: 'edit' })}><FaTrash /> Excluir</button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
            {/* Desktop: tabela */}
            <table className="hidden md:table w-full text-left mb-4 table-auto rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-gray-900">
                  <th className="py-5 px-4 text-gray-200 text-center cursor-pointer font-semibold tracking-wide text-lg" onClick={() => { setSortField('tipo'); setSortAsc(sortField === 'tipo' ? !sortAsc : true); }}>
                    Tipo <FaSort className="inline ml-1" />
                  </th>
                  <th className="py-5 px-4 text-gray-200 text-center cursor-pointer font-semibold tracking-wide text-lg" onClick={() => { setSortField('status'); setSortAsc(sortField === 'status' ? !sortAsc : true); }}>
                    Status <FaSort className="inline ml-1" />
                  </th>
                  <th className="py-5 px-4 text-gray-200 text-center font-semibold tracking-wide text-lg">Descrição</th>
                  <th className="py-5 px-4 text-gray-200 text-center font-semibold tracking-wide text-lg">Ações</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((item, idx) => (
                  <tr key={item.id} className={`border-b border-gray-900 text-center align-middle ${idx % 2 === 0 ? 'bg-gray-950' : 'bg-gray-900'} hover:bg-gray-800 transition-all`}>
                    <td className="py-5 px-4 text-gray-100 align-middle flex items-center gap-2 justify-center text-base">
                      <FaKey className="text-blue-400" title="Política de segurança" />
                      <span title={item.tipo} className="font-medium text-sm">{item.tipo}</span>
                    </td>
                    <td className="py-5 px-4 align-middle">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1 justify-center ${item.status === 'Ativo' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'} shadow-sm`}
                            title={item.status === 'Ativo' ? 'Política ativa' : 'Política inativa'}>
                        {item.status === 'Ativo' ? <FaCheckCircle className="text-white" /> : <FaExclamationTriangle className="text-white" />} {item.status}
                      </span>
                    </td>
                    <td className="py-4 px-3 text-gray-100 align-middle text-left break-words whitespace-normal text-base" style={{wordBreak:'break-word'}} title={item.descricao}>{item.descricao}</td>
                    <td className="py-4 px-2 align-middle flex items-center gap-1 justify-center whitespace-nowrap min-w-[120px]">
                      <button className="px-3 py-1 rounded bg-blue-700 text-white text-xs hover:bg-blue-800 active:scale-95 transition flex items-center gap-1 mx-auto font-semibold shadow-sm focus:ring-2 focus:ring-blue-400" onClick={() => openDetalhesModal(item)} title="Ver detalhes" aria-label="Ver detalhes"><FaHistory /> Detalhes</button>
                      {MOCK_USER_ROLE === 'admin' && (
                        <>
                          <button className="px-3 py-1 rounded bg-yellow-600 text-white text-xs hover:bg-yellow-700 active:scale-95 transition flex items-center gap-1 mx-auto font-semibold shadow-sm focus:ring-2 focus:ring-yellow-400" onClick={() => openEditModal(item)} title="Editar" aria-label="Editar"><FaEdit /> Editar</button>
                          <button className="px-3 py-1 rounded bg-red-600 text-white text-xs hover:bg-red-700 active:scale-95 transition flex items-center gap-1 mx-auto font-semibold shadow-sm focus:ring-2 focus:ring-red-400" onClick={() => setModal({ open: true, item, mode: 'edit' })} title="Excluir" aria-label="Excluir"><FaTrash /> Excluir</button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {/* Paginação */}
            <div className="flex justify-between items-center mt-4">
              <span className="text-gray-400 text-sm font-medium">Página {page} de {totalPages}</span>
              <div className="flex gap-2">
                <button className="px-3 py-1 rounded-full bg-gray-700 text-white text-sm disabled:opacity-50 font-semibold shadow-sm active:scale-95 transition" onClick={() => setPage(page - 1)} disabled={page === 1} aria-label="Anterior">Anterior</button>
                <button className="px-3 py-1 rounded-full bg-gray-700 text-white text-sm disabled:opacity-50 font-semibold shadow-sm active:scale-95 transition" onClick={() => setPage(page + 1)} disabled={page === totalPages} aria-label="Próxima">Próxima</button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Modal Detalhes, Edit, Create */}
      {modal.open && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
            {modal.mode === 'detalhes' && modal.item && (
              <>
                <FaShieldAlt className="text-5xl text-green-400 mb-2 drop-shadow-md" />
                <div className="font-bold text-xl text-white mb-2">Detalhes da Política</div>
                <div className="w-full text-gray-300 text-base flex flex-col gap-2">
                  <span><b>Tipo:</b> {modal.item.tipo}</span>
                  <span><b>Status:</b> {modal.item.status}</span>
                  <span><b>Descrição:</b> {modal.item.descricao}</span>
                  <span><b>Histórico:</b></span>
                  <ul className="ml-4 list-disc">
                    {modal.item.historico.map((h, idx) => <li key={idx}>{h}</li>)}
                  </ul>
                </div>
                <button className="mt-4 px-5 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition-all shadow-sm focus:ring-2 focus:ring-gray-400" onClick={closeModal}>Fechar</button>
              </>
            )}
            {modal.mode === 'create' && (
              <>
                <div className="font-bold text-xl text-white mb-2">Nova Política</div>
                <form className="w-full flex flex-col gap-3" onSubmit={e => { e.preventDefault(); handleCreate(); }}>
                  <input className="rounded-lg bg-gray-800 border border-gray-700 text-gray-200 px-4 py-2 shadow-sm" placeholder="Tipo" value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })} required aria-label="Tipo" />
                  <select className="rounded-lg bg-gray-800 border border-gray-700 text-gray-200 px-4 py-2 shadow-sm" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} aria-label="Status">
                    <option value="Ativo">Ativo</option>
                    <option value="Inativo">Inativo</option>
                  </select>
                  <textarea className="rounded-lg bg-gray-800 border border-gray-700 text-gray-200 px-4 py-2 shadow-sm" placeholder="Descrição" value={form.descricao} onChange={e => setForm({ ...form, descricao: e.target.value })} required aria-label="Descrição" />
                  <button className="mt-2 px-5 py-2 rounded-lg bg-green-700 hover:bg-green-800 text-white font-semibold transition-all shadow-sm focus:ring-2 focus:ring-green-400" type="submit">Salvar</button>
                  <button className="mt-2 px-5 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition-all shadow-sm focus:ring-2 focus:ring-gray-400" type="button" onClick={closeModal}>Cancelar</button>
                </form>
              </>
            )}
            {modal.mode === 'edit' && modal.item && (
              <>
                <div className="font-bold text-xl text-white mb-2">Editar/Excluir Política</div>
                <form className="w-full flex flex-col gap-3" onSubmit={e => { e.preventDefault(); handleEdit(); }}>
                  <input className="rounded-lg bg-gray-800 border border-gray-700 text-gray-200 px-4 py-2 shadow-sm" placeholder="Tipo" value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })} required aria-label="Tipo" />
                  <select className="rounded-lg bg-gray-800 border border-gray-700 text-gray-200 px-4 py-2 shadow-sm" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} aria-label="Status">
                    <option value="Ativo">Ativo</option>
                    <option value="Inativo">Inativo</option>
                  </select>
                  <textarea className="rounded-lg bg-gray-800 border border-gray-700 text-gray-200 px-4 py-2 shadow-sm" placeholder="Descrição" value={form.descricao} onChange={e => setForm({ ...form, descricao: e.target.value })} required aria-label="Descrição" />
                  <button className="mt-2 px-5 py-2 rounded-lg bg-yellow-700 hover:bg-yellow-800 text-white font-semibold transition-all shadow-sm focus:ring-2 focus:ring-yellow-400" type="submit">Salvar</button>
                  <button className="mt-2 px-5 py-2 rounded-lg bg-red-700 hover:bg-red-800 text-white font-semibold transition-all shadow-sm focus:ring-2 focus:ring-red-400" type="button" onClick={() => handleDelete(modal.item!.id)}>Excluir</button>
                  <button className="mt-2 px-5 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition-all shadow-sm focus:ring-2 focus:ring-gray-400" type="button" onClick={closeModal}>Cancelar</button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
      {/* Acessibilidade extra: skip link */}
      <a href="#main-table" className="sr-only focus:not-sr-only absolute top-2 left-2 bg-green-700 text-white px-3 py-1 rounded">Ir para tabela</a>
    </div>
  );
}
