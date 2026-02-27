"use client";
import { useState } from "react";
import { FaGlobe, FaEdit, FaSave, FaEye, FaPlus, FaTrashAlt, FaFlag, FaStar, FaFileExport, FaFileImport, FaHistory, FaInfoCircle } from "react-icons/fa";

// Removido mocks. Idiomas serão buscados do backend.

export default function IdiomasDashboard() {
  const [idiomas, setIdiomas] = useState([]);
    // Busca idiomas reais do backend
    useEffect(() => {
      async function fetchIdiomas() {
        try {
          const token = localStorage.getItem('token');
          const res = await fetch('http://localhost:4000/languages', {
            headers: { Authorization: `Bearer ${token}` }
          });
          if (res.ok) {
            const data = await res.json();
            setIdiomas(data);
          }
        } catch (err) {
          setFeedback('Erro ao buscar idiomas');
        }
      }
      fetchIdiomas();
    }, []);
  const [novoIdioma, setNovoIdioma] = useState({ codigo: "", nome: "", ativo: false, padrao: false });
  const [feedback, setFeedback] = useState("");
  const [erro, setErro] = useState("");
  const [modalJson, setModalJson] = useState(false);
  const [modalHistorico, setModalHistorico] = useState(false);
  const [modalRemover, setModalRemover] = useState({ open: false, idx: null });
  const [busca, setBusca] = useState("");
  const [editandoIdx, setEditandoIdx] = useState(null);
  const [editIdioma, setEditIdioma] = useState({ codigo: "", nome: "" });

  // Filtro de busca
  const idiomasFiltrados = idiomas.filter(i =>
    i.codigo.toLowerCase().includes(busca.toLowerCase()) ||
    i.nome.toLowerCase().includes(busca.toLowerCase())
  );

  function handleSalvar() {
    setErro("");
    if (!novoIdioma.codigo || !novoIdioma.nome) {
      setErro("Código e nome são obrigatórios.");
      return;
    }
    if (!/^([a-z]{2,3})-([A-Z]{2,3})$/.test(novoIdioma.codigo)) {
      setErro("Código deve ser no formato xx-XX (ex: en-US)");
      return;
    }
    if (idiomas.some(i => i.codigo === novoIdioma.codigo)) {
      setErro("Código já existe.");
      return;
    }
    setIdiomas([...idiomas, novoIdioma]);
    setNovoIdioma({ codigo: "", nome: "", ativo: false, padrao: false });
    setFeedback("Idioma adicionado!");
    setTimeout(() => setFeedback("") , 2000);
  }

  function handleToggleAtivo(idx) {
    setIdiomas(idiomas.map((idioma, i) => i === idx ? { ...idioma, ativo: !idioma.ativo } : idioma));
    setFeedback("Idioma atualizado!");
    setTimeout(() => setFeedback("") , 2000);
  }

  function handleRemover(idx) {
    setModalRemover({ open: true, idx });
  }
  function confirmRemover() {
    setIdiomas(idiomas.filter((_, i) => i !== modalRemover.idx));
    setModalRemover({ open: false, idx: null });
    setFeedback("Idioma removido!");
    setTimeout(() => setFeedback("") , 2000);
  }

  function handleEditar(idx) {
    setEditandoIdx(idx);
    setEditIdioma({ codigo: idiomas[idx].codigo, nome: idiomas[idx].nome });
  }
  function handleSalvarEdicao(idx) {
    if (!editIdioma.codigo || !editIdioma.nome) {
      setErro("Código e nome são obrigatórios.");
      return;
    }
    if (!/^([a-z]{2,3})-([A-Z]{2,3})$/.test(editIdioma.codigo)) {
      setErro("Código deve ser no formato xx-XX (ex: en-US)");
      return;
    }
    setIdiomas(idiomas.map((idioma, i) => i === idx ? { ...idioma, codigo: editIdioma.codigo, nome: editIdioma.nome } : idioma));
    setEditandoIdx(null);
    setFeedback("Idioma editado!");
    setTimeout(() => setFeedback("") , 2000);
  }
  function handleExportar() {
    setFeedback("Idiomas exportados (mock)!");
    setTimeout(() => setFeedback("") , 2000);
  }
  function handleImportar() {
    setFeedback("Idiomas importados (mock)!");
    setTimeout(() => setFeedback("") , 2000);
  }
  function handlePadrao(idx) {
    setIdiomas(idiomas.map((idioma, i) => ({ ...idioma, padrao: i === idx })));
    setFeedback("Idioma padrão definido!");
    setTimeout(() => setFeedback("") , 2000);
  }

  return (
    <div className="max-w-3xl mx-auto py-10 px-4 flex flex-col items-center">
      <div className="w-full flex items-center justify-between mb-8 flex-wrap gap-4">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <FaGlobe className="text-blue-400" /> Multi-idioma
          <a href="#" className="ml-2 text-gray-400 hover:text-blue-400" title="Saiba mais sobre multi-idioma"><FaInfoCircle /></a>
        </h1>
        <div className="flex gap-2 flex-wrap justify-end">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 text-white font-semibold shadow hover:bg-blue-800 transition" aria-label="Exportar idiomas" title="Exportar idiomas mock" onClick={handleExportar}><FaFileExport /> Exportar</button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-700 text-white font-semibold shadow hover:bg-green-800 transition" aria-label="Importar idiomas" title="Importar idiomas mock" onClick={handleImportar}><FaFileImport /> Importar</button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-700 text-white font-semibold shadow hover:bg-gray-800 transition" onClick={() => setModalJson(true)}><FaEye /> Visualizar JSON</button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-700 text-white font-semibold shadow hover:bg-gray-800 transition" onClick={() => setModalHistorico(true)}><FaHistory /> Histórico</button>
        </div>
      </div>
      <div className="w-full flex justify-center mb-6">
        <div className="relative w-full max-w-md">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <FaEye />
          </span>
          <input
            type="text"
            className="pl-10 pr-4 py-2 rounded-full bg-gray-800 border border-gray-700 text-gray-200 w-full shadow focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-150"
            placeholder="Buscar idioma..."
            value={busca}
            onChange={e => setBusca(e.target.value)}
            aria-label="Buscar idioma"
            title="Digite para filtrar idiomas"
          />
        </div>
      </div>
      {feedback && <span className="text-green-400 font-semibold animate-fade-in mb-4 block text-center" role="alert">{feedback}</span>}
      {erro && <span className="text-red-400 font-semibold animate-fade-in mb-4 block text-center" role="alert">{erro}</span>}
      <div className="w-full bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-6 flex flex-col gap-4 items-center">
        <table className="w-full text-left mb-4">
          <thead>
            <tr>
              <th className="py-2 px-3 text-gray-300 text-center">Código</th>
              <th className="py-2 px-3 text-gray-300 text-center">Nome</th>
              <th className="py-2 px-3 text-gray-300 text-center">Flag</th>
              <th className="py-2 px-3 text-gray-300 text-center">Ativo</th>
              <th className="py-2 px-3 text-gray-300 text-center">Padrão</th>
              <th className="py-2 px-3 text-gray-300 text-center">Ações</th>
            </tr>
          </thead>
          <tbody>
            {idiomasFiltrados.map((idioma, idx) => (
              <tr key={idioma.codigo} className="border-b border-gray-800 text-center align-middle">
                <td className="py-2 px-3 text-gray-200 align-middle">
                  {editandoIdx === idx ? (
                    <input type="text" className="rounded bg-gray-800 border border-gray-700 px-2 py-1 text-gray-200 w-24 text-center h-8" value={editIdioma.codigo} onChange={e => setEditIdioma({ ...editIdioma, codigo: e.target.value })} />
                  ) : <span className="inline-block h-8 leading-8 align-middle">{idioma.codigo}</span>}
                </td>
                <td className="py-2 px-3 text-gray-200 align-middle">
                  {editandoIdx === idx ? (
                    <input type="text" className="rounded bg-gray-800 border border-gray-700 px-2 py-1 text-gray-200 w-32 text-center h-8" value={editIdioma.nome} onChange={e => setEditIdioma({ ...editIdioma, nome: e.target.value })} />
                  ) : <span className="inline-block h-8 leading-8 align-middle">{idioma.nome}</span>}
                </td>
                <td className="py-2 px-3 text-2xl align-middle">
                  <span className="inline-block h-8 leading-8 align-middle">{FLAGS[idioma.codigo] || <FaFlag />}</span>
                </td>
                <td className="py-2 px-3 align-middle">
                  <button className={`px-2 py-1 rounded ${idioma.ativo ? 'bg-green-700' : 'bg-gray-700'} text-white text-xs w-16 h-8 flex items-center justify-center`} onClick={() => handleToggleAtivo(idx)} aria-label={idioma.ativo ? "Desativar idioma" : "Ativar idioma"}>{idioma.ativo ? "Ativo" : "Inativo"}</button>
                </td>
                <td className="py-2 px-3 align-middle">
                  <button className={`px-2 py-1 rounded ${idioma.padrao ? 'bg-yellow-500' : 'bg-gray-700'} text-white text-xs flex items-center gap-1 w-20 h-8 justify-center`} onClick={() => handlePadrao(idx)} aria-label="Definir como padrão">{idioma.padrao ? <FaStar /> : <FaStar />} {idioma.padrao ? "Padrão" : "Definir"}</button>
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
                        <button className="px-2 py-1 rounded bg-blue-700 text-white text-xs hover:bg-blue-800 transition flex items-center gap-1 h-8" onClick={() => handleEditar(idx)} title="Editar idioma"><FaEdit /> Editar</button>
                        <button className="px-2 py-1 rounded bg-red-700 text-white text-xs hover:bg-red-800 transition flex items-center gap-1 h-8" onClick={() => handleRemover(idx)} title="Remover idioma"><FaTrashAlt /> Remover</button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="w-full flex flex-col gap-2 items-center">
          <h2 className="text-lg font-bold text-gray-200 mb-2 text-center">Adicionar novo idioma <span title="Preencha todos os campos para adicionar um idioma" className="ml-1 text-gray-400"><FaInfoCircle /></span></h2>
          <div className="w-full flex flex-col md:flex-row gap-2 justify-center items-center">
            <input type="text" placeholder="Código (ex: en-US)" className="rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200 w-full md:w-40 text-center" value={novoIdioma.codigo} onChange={e => setNovoIdioma({ ...novoIdioma, codigo: e.target.value })} />
            <input type="text" placeholder="Nome do idioma" className="rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200 w-full md:w-56 text-center" value={novoIdioma.nome} onChange={e => setNovoIdioma({ ...novoIdioma, nome: e.target.value })} />
            <div className="flex items-center gap-2">
              <input type="checkbox" id="ativo" checked={novoIdioma.ativo} onChange={e => setNovoIdioma({ ...novoIdioma, ativo: e.target.checked })} />
              <label htmlFor="ativo" className="text-gray-200">Ativo</label>
              <input type="checkbox" id="padrao" checked={novoIdioma.padrao} onChange={e => setNovoIdioma({ ...novoIdioma, padrao: e.target.checked })} />
              <label htmlFor="padrao" className="text-gray-200">Padrão</label>
            </div>
            <button className="py-2 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition flex items-center gap-2 justify-center" onClick={handleSalvar}><FaPlus /> Adicionar idioma</button>
          </div>
        </div>
      </div>
      {/* Modal JSON */}
      {modalJson && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-lg w-full flex flex-col items-center gap-3">
            <FaGlobe className="text-5xl text-blue-400 mb-2" />
            <div className="font-bold text-lg text-white mb-2">Idiomas (JSON)</div>
            <pre className="bg-gray-800 text-gray-200 rounded-lg p-4 w-full text-xs overflow-x-auto max-h-64">{JSON.stringify(idiomas, null, 2)}</pre>
            <button className="mt-4 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalJson(false)}>Fechar</button>
          </div>
        </div>
      )}
      {/* Modal Histórico */}
      {modalHistorico && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-lg w-full flex flex-col items-center gap-3">
            <FaHistory className="text-5xl text-blue-400 mb-2" />
            <div className="font-bold text-lg text-white mb-2">Histórico de alterações</div>
            <div className="w-full flex flex-col gap-2">
              {HISTORICO_MOCK.length === 0 ? (
                <span className="text-gray-500 text-xs">Nenhuma alteração registrada.</span>
              ) : (
                HISTORICO_MOCK.map((h, idx) => (
                  <span key={idx} className="text-gray-400 text-xs">{h.data} - <b>{h.acao}</b>: {h.idioma}</span>
                ))
              )}
            </div>
            <button className="mt-4 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalHistorico(false)}>Fechar</button>
          </div>
        </div>
      )}
      {/* Modal Remover idioma */}
      {modalRemover.open && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
            <FaTrashAlt className="text-5xl text-red-400 mb-2" />
            <div className="font-bold text-lg text-white mb-2">Remover idioma</div>
            <span className="text-gray-200 mb-2">Tem certeza que deseja remover este idioma?</span>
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
