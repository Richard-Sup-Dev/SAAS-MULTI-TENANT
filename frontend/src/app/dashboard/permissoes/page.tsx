"use client";
import { useState } from "react";
import { FaUserShield, FaEdit, FaSave, FaEye, FaPlus, FaTrashAlt, FaInfoCircle, FaFileExport, FaFileImport, FaHistory, FaSearch } from "react-icons/fa";

// Removido mocks. Permissões e papéis serão buscados do backend.

export default function PermissoesDashboard() {
  const [roles, setRoles] = useState([]);
  const [permissoes, setPermissoes] = useState([]);
    // Busca permissões e papéis reais do backend
    useEffect(() => {
      async function fetchPermissoesRoles() {
        try {
          const token = localStorage.getItem('token');
          const resRoles = await fetch('http://localhost:4000/roles', {
            headers: { Authorization: `Bearer ${token}` }
          });
          if (resRoles.ok) {
            const dataRoles = await resRoles.json();
            setRoles(dataRoles);
          }
          const resPerms = await fetch('http://localhost:4000/permissions', {
            headers: { Authorization: `Bearer ${token}` }
          });
          if (resPerms.ok) {
            const dataPerms = await resPerms.json();
            setPermissoes(dataPerms);
          }
        } catch (err) {
          setFeedback('Erro ao buscar permissões ou papéis');
        }
      }
      fetchPermissoesRoles();
    }, []);
  const [novoRole, setNovoRole] = useState<{ nome: string; descricao: string; permissoes: string[] }>({ nome: "", descricao: "", permissoes: [] });
  const [feedback, setFeedback] = useState("");
  const [erro, setErro] = useState("");
  const [editandoIdx, setEditandoIdx] = useState(null);
  const [editRole, setEditRole] = useState<{ nome: string; descricao: string; permissoes: string[] }>({ nome: "", descricao: "", permissoes: [] });
  const [modalJson, setModalJson] = useState(false);
  const [modalHistorico, setModalHistorico] = useState(false);
  const [modalRemover, setModalRemover] = useState({ open: false, idx: null });
  const [busca, setBusca] = useState("");

  // Filtro de busca
  const rolesFiltrados = roles.filter(r =>
    r.nome.toLowerCase().includes(busca.toLowerCase()) ||
    r.descricao.toLowerCase().includes(busca.toLowerCase()) ||
    r.permissoes.some(p => p.toLowerCase().includes(busca.toLowerCase()))
  );

  function handleSalvar() {
    setErro("");
    if (!novoRole.nome || !novoRole.descricao) {
      setErro("Nome e descrição são obrigatórios.");
      return;
    }
    if (roles.some(r => r.nome === novoRole.nome)) {
      setErro("Nome de papel já existe.");
      return;
    }
    setRoles([...roles, novoRole]);
    setNovoRole({ nome: "", descricao: "", permissoes: [] });
    setFeedback("Papel adicionado!");
    setTimeout(() => setFeedback("") , 2000);
  }

  function handleRemover(idx) {
    setModalRemover({ open: true, idx });
  }
  function confirmRemover() {
    setRoles(roles.filter((_, i) => i !== modalRemover.idx));
    setModalRemover({ open: false, idx: null });
    setFeedback("Papel removido!");
    setTimeout(() => setFeedback("") , 2000);
  }

  function handleEditar(idx) {
    setEditandoIdx(idx);
    setEditRole({ ...roles[idx] });
  }
  function handleSalvarEdicao(idx) {
    if (!editRole.nome || !editRole.descricao) {
      setErro("Nome e descrição são obrigatórios.");
      return;
    }
    setRoles(roles.map((r, i) => i === idx ? editRole : r));
    setEditandoIdx(null);
    setFeedback("Papel editado!");
    setTimeout(() => setFeedback("") , 2000);
  }
  function handlePermissaoChange(roleObj, perm) {
    if (roleObj.permissoes.includes(perm)) {
      return roleObj.permissoes.filter(p => p !== perm);
    } else {
      return [...roleObj.permissoes, perm];
    }
  }
  function handleExportar() {
    setFeedback("Papéis exportados (mock)!");
    setTimeout(() => setFeedback("") , 2000);
  }
  function handleImportar() {
    setFeedback("Papéis importados (mock)!");
    setTimeout(() => setFeedback("") , 2000);
  }

  return (
    <div className="w-full flex flex-col items-center py-10 px-4">
      <div className="w-full flex items-center justify-between mb-8 flex-wrap gap-4">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <FaUserShield className="text-purple-400" /> Permissões & Papéis
          <a href="#" className="ml-2 text-gray-400 hover:text-purple-400" title="Saiba mais sobre permissões"><FaInfoCircle /></a>
        </h1>
        <div className="flex gap-2 flex-wrap justify-end">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-700 text-white font-semibold shadow hover:bg-purple-800 transition" aria-label="Exportar papéis" title="Exportar papéis mock" onClick={handleExportar}><FaFileExport /> Exportar</button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-700 text-white font-semibold shadow hover:bg-green-800 transition" aria-label="Importar papéis" title="Importar papéis mock" onClick={handleImportar}><FaFileImport /> Importar</button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-700 text-white font-semibold shadow hover:bg-gray-800 transition" onClick={() => setModalJson(true)}><FaEye /> Visualizar JSON</button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-700 text-white font-semibold shadow hover:bg-gray-800 transition" onClick={() => setModalHistorico(true)}><FaHistory /> Histórico</button>
        </div>
      </div>
      <div className="w-full flex justify-center mb-6">
        <div className="relative w-full max-w-md">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <FaSearch />
          </span>
          <input
            type="text"
            className="pl-10 pr-4 py-2 rounded-full bg-gray-800 border border-gray-700 text-gray-200 w-full shadow focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-150"
            placeholder="Buscar papel, permissão..."
            value={busca}
            onChange={e => setBusca(e.target.value)}
            aria-label="Buscar papel ou permissão"
            title="Digite para filtrar papéis ou permissões"
          />
        </div>
      </div>
      {feedback && <span className="text-green-400 font-semibold animate-fade-in mb-4 block text-center" role="alert">{feedback}</span>}
      {erro && <span className="text-red-400 font-semibold animate-fade-in mb-4 block text-center" role="alert">{erro}</span>}
      <div className="w-full max-w-5xl bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-6 flex flex-col gap-4 items-center overflow-x-auto mx-auto">
        <table className="w-full min-w-[900px] text-left mb-4 table-fixed">
          <colgroup>
            <col style={{ width: '14%' }} />
            <col style={{ width: '26%' }} />
            <col style={{ width: '40%' }} />
            <col style={{ width: '20%' }} />
          </colgroup>
          <thead>
            <tr>
              <th className="py-2 px-3 text-gray-300 text-center">Nome</th>
              <th className="py-2 px-3 text-gray-300 text-center">Descrição</th>
              <th className="py-2 px-3 text-gray-300 text-center">Permissões</th>
              <th className="py-2 px-3 text-gray-300 text-center">Ações</th>
            </tr>
          </thead>
          <tbody>
            {rolesFiltrados.map((role, idx) => (
              <tr key={role.nome} className="border-b border-gray-800 text-center align-middle hover:bg-gray-800 transition">
                <td className="py-2 px-3 text-gray-200 align-middle">
                  {editandoIdx === idx ? (
                    <input type="text" className="rounded bg-gray-800 border border-gray-700 px-2 py-1 text-gray-200 w-24 text-center h-8" value={editRole.nome} onChange={e => setEditRole({ ...editRole, nome: e.target.value })} />
                  ) : <span className="inline-block h-8 leading-8 align-middle">{role.nome}</span>}
                </td>
                <td className="py-2 px-3 text-gray-200 align-middle max-w-[260px] break-words whitespace-pre-line">
                  {editandoIdx === idx ? (
                    <input type="text" className="rounded bg-gray-800 border border-gray-700 px-2 py-1 text-gray-200 w-40 text-center h-8" value={editRole.descricao} onChange={e => setEditRole({ ...editRole, descricao: e.target.value })} />
                  ) : <span className="block min-h-[32px] align-middle break-words whitespace-pre-line">{role.descricao}</span>}
                </td>
                <td className="py-2 px-3 align-middle max-w-[350px]">
                  {editandoIdx === idx ? (
                    <div className="flex flex-wrap gap-2 justify-start items-center min-h-[40px]">
                      {permissoes.map(perm => (
                        <label key={perm} className="flex items-center gap-1 text-xs text-gray-300 bg-gray-800 px-2 py-1 rounded cursor-pointer" title={perm}>
                          <input type="checkbox" checked={editRole.permissoes.includes(perm)} onChange={() => setEditRole({ ...editRole, permissoes: handlePermissaoChange(editRole, perm) })} />
                          {perm}
                        </label>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2 justify-start items-center min-h-[40px]">
                      {role.permissoes.map((perm, i) => (
                        <span key={perm} className="bg-purple-700 text-white px-2 py-0.5 rounded text-xs font-semibold whitespace-nowrap" title={perm} style={{display: 'inline-block'}}>{perm}</span>
                      ))}
                    </div>
                  )}
                </td>
                <td className="py-2 px-3 align-middle">
                  <div className="flex gap-2 justify-center items-center h-8">
                    {editandoIdx === idx ? (
                      <>
                        <button className="px-2 py-1 rounded bg-green-700 text-white text-xs hover:bg-green-800 transition flex items-center gap-1 h-8" onClick={() => handleSalvarEdicao(idx)}><FaSave /> Salvar</button>
                        <button className="px-2 py-1 rounded bg-gray-700 text-white text-xs hover:bg-gray-800 transition flex items-center gap-1 h-8" onClick={() => setEditandoIdx(null)}>Cancelar</button>
                      </>
                    ) : (
                      <>
                        <button className="px-2 py-1 rounded bg-purple-700 text-white text-xs hover:bg-purple-800 transition flex items-center gap-1 h-8" onClick={() => handleEditar(idx)} title="Editar papel"><FaEdit /> Editar</button>
                        <button className="px-2 py-1 rounded bg-red-700 text-white text-xs hover:bg-red-800 transition flex items-center gap-1 h-8" onClick={() => handleRemover(idx)} title="Remover papel"><FaTrashAlt /> Remover</button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="w-full flex flex-col gap-6 items-center">
          <h2 className="text-lg font-bold text-gray-200 mb-2 text-center">Adicionar novo papel <span title="Preencha todos os campos para adicionar um papel" className="ml-1 text-gray-400"><FaInfoCircle /></span></h2>
          <form className="w-full max-w-2xl flex flex-col gap-8 items-center bg-gray-800 rounded-2xl p-8 shadow-lg" onSubmit={e => { e.preventDefault(); handleSalvar(); }}>
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="text" placeholder="Nome do papel" className="rounded-xl bg-gray-900 border border-gray-700 px-6 py-4 text-gray-200 w-full text-center text-lg focus:ring-2 focus:ring-purple-500 transition" value={novoRole.nome} onChange={e => setNovoRole({ ...novoRole, nome: e.target.value })} />
              <input type="text" placeholder="Descrição" className="rounded-xl bg-gray-900 border border-gray-700 px-6 py-4 text-gray-200 w-full text-center text-lg focus:ring-2 focus:ring-purple-500 transition" value={novoRole.descricao} onChange={e => setNovoRole({ ...novoRole, descricao: e.target.value })} />
            </div>
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {permissoes.map(perm => (
                <label key={perm} className="flex items-center gap-3 text-sm text-gray-300 bg-gray-900 px-6 py-4 rounded-xl cursor-pointer transition hover:bg-purple-900 w-full min-w-[180px] justify-center shadow-md" title={perm}>
                  <input type="checkbox" className="accent-purple-500 scale-125" checked={novoRole.permissoes.includes(perm)} onChange={() => setNovoRole({ ...novoRole, permissoes: handlePermissaoChange(novoRole, perm) })} />
                  <span className="font-semibold text-base">{perm}</span>
                </label>
              ))}
            </div>
            <div className="w-full flex justify-center mt-2">
              <button type="submit" className="py-4 px-12 rounded-full bg-purple-700 hover:bg-purple-800 text-white font-bold text-xl transition flex items-center gap-3 shadow-xl w-full sm:w-auto"><FaPlus /> Adicionar papel</button>
            </div>
          </form>
        </div>
      </div>
      {/* Modal JSON */}
      {modalJson && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-lg w-full flex flex-col items-center gap-3">
            <FaUserShield className="text-5xl text-purple-400 mb-2" />
            <div className="font-bold text-lg text-white mb-2">Papéis & Permissões (JSON)</div>
            <pre className="bg-gray-800 text-gray-200 rounded-lg p-4 w-full text-xs overflow-x-auto max-h-64">{JSON.stringify(roles, null, 2)}</pre>
            <button className="mt-4 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalJson(false)}>Fechar</button>
          </div>
        </div>
      )}
      {/* Modal Histórico */}
      {modalHistorico && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-lg w-full flex flex-col items-center gap-3">
            <FaHistory className="text-5xl text-purple-400 mb-2" />
            <div className="font-bold text-lg text-white mb-2">Histórico de alterações</div>
            <div className="w-full flex flex-col gap-2">
              {HISTORICO_MOCK.length === 0 ? (
                <span className="text-gray-500 text-xs">Nenhuma alteração registrada.</span>
              ) : (
                HISTORICO_MOCK.map((h, idx) => (
                  <span key={idx} className="text-gray-400 text-xs">{h.data} - <b>{h.acao}</b>: {h.papel}</span>
                ))
              )}
            </div>
            <button className="mt-4 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalHistorico(false)}>Fechar</button>
          </div>
        </div>
      )}
      {/* Modal Remover papel */}
      {modalRemover.open && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
            <FaTrashAlt className="text-5xl text-red-400 mb-2" />
            <div className="font-bold text-lg text-white mb-2">Remover papel</div>
            <span className="text-gray-200 mb-2">Tem certeza que deseja remover este papel?</span>
            <div className="flex gap-2 mt-2">
              <button className="px-4 py-2 rounded-lg bg-red-700 hover:bg-red-800 text-white font-semibold transition" onClick={confirmRemover}>Remover</button>
              <button className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalRemover({ open: false, idx: null })}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
