"use client";
import { useState } from "react";
import { FaFileExport, FaFileImport, FaHistory, FaInfoCircle } from "react-icons/fa";
import { FaCog, FaEdit, FaSave, FaEye } from "react-icons/fa";

const CONFIGURACOES_MOCK = {
  empresa: "Minha Empresa SaaS",
  email: "contato@empresa.com",
  tema: "dark",
  notificacoes: true,
  idioma: "pt-BR",
};
const HISTORICO_MOCK = [
  { data: "2026-02-01 10:00", campo: "email", valor: "contato@empresa.com" },
  { data: "2026-01-20 09:30", campo: "tema", valor: "dark" },
];

export default function ConfiguracoesPage() {
  const [config, setConfig] = useState(CONFIGURACOES_MOCK);
  const [editando, setEditando] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [erro, setErro] = useState("");
  const [modalDetalhe, setModalDetalhe] = useState(false);
  const [modalHistorico, setModalHistorico] = useState(false);

  function handleSalvar(e) {
    e.preventDefault();
    setErro("");
    if (!config.empresa.trim()) {
      setErro("O nome da empresa é obrigatório.");
      return;
    }
    if (!config.email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) {
      setErro("Email inválido.");
      return;
    }
    setEditando(false);
    setFeedback("Configurações salvas com sucesso!");
    setTimeout(() => setFeedback("") , 2000);
  }
  function handleExportar() {
    setFeedback("Configurações exportadas (mock)!");
    setTimeout(() => setFeedback("") , 2000);
  }
  function handleImportar() {
    setFeedback("Configurações importadas (mock)!");
    setTimeout(() => setFeedback("") , 2000);
  }

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <h1 className="text-2xl font-bold flex items-center gap-2"><FaCog className="text-gray-400" /> Configurações
          <a href="#" className="ml-2 text-gray-400 hover:text-green-400" title="Saiba mais sobre configurações"><FaInfoCircle /></a>
        </h1>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-900/20 text-blue-400 font-semibold shadow hover:bg-blue-700 hover:text-white transition" aria-label="Exportar configurações" title="Exportar configurações mock" onClick={handleExportar}><FaFileExport /> Exportar</button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-900/20 text-green-400 font-semibold shadow hover:bg-green-700 hover:text-white transition" aria-label="Importar configurações" title="Importar configurações mock" onClick={handleImportar}><FaFileImport /> Importar</button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-700 text-white font-semibold shadow hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 transition" aria-label={editando ? "Salvar configurações" : "Editar configurações"} onClick={() => editando ? setEditando(false) : setEditando(true)}>{editando ? <FaSave /> : <FaEdit />} {editando ? "Salvar" : "Editar"}</button>
        </div>
      </div>
      {feedback && <span className="text-green-400 font-semibold animate-fade-in mb-4 block" role="alert">{feedback}</span>}
      {erro && <span className="text-red-400 font-semibold animate-fade-in mb-4 block" role="alert">{erro}</span>}
      <form className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-6 flex flex-col gap-4" onSubmit={handleSalvar} aria-label="Formulário de configurações">
        <div className="flex flex-col gap-2">
          <label className="text-gray-300 font-semibold" htmlFor="empresa">Empresa</label>
          <input id="empresa" type="text" className="rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={config.empresa} onChange={e => setConfig({ ...config, empresa: e.target.value })} disabled={!editando} aria-required="true" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-gray-300 font-semibold" htmlFor="email">Email</label>
          <input id="email" type="email" className="rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={config.email} onChange={e => setConfig({ ...config, email: e.target.value })} disabled={!editando} aria-required="true" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-gray-300 font-semibold" htmlFor="tema">Tema</label>
          <select id="tema" className="rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={config.tema} onChange={e => setConfig({ ...config, tema: e.target.value })} disabled={!editando}>
            <option value="dark">Escuro</option>
            <option value="light">Claro</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-gray-300 font-semibold" htmlFor="notificacoes">Notificações</label>
          <select id="notificacoes" className="rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={config.notificacoes ? "sim" : "nao"} onChange={e => setConfig({ ...config, notificacoes: e.target.value === "sim" })} disabled={!editando}>
            <option value="sim">Sim</option>
            <option value="nao">Não</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-gray-300 font-semibold" htmlFor="idioma">Idioma</label>
          <select id="idioma" className="rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={config.idioma} onChange={e => setConfig({ ...config, idioma: e.target.value })} disabled={!editando}>
            <option value="pt-BR">Português (Brasil)</option>
            <option value="en-US">Inglês (EUA)</option>
          </select>
        </div>
        {editando && (
          <button type="submit" className="mt-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold transition flex items-center gap-2 justify-center"><FaSave /> Salvar</button>
        )}
      </form>
      <div className="flex gap-2 mt-8">
        <button className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition flex items-center gap-2" onClick={() => setModalDetalhe(true)}><FaEye /> Visualizar JSON</button>
        <button className="px-4 py-2 rounded-lg bg-blue-900/20 text-blue-400 font-semibold shadow hover:bg-blue-700 hover:text-white transition flex items-center gap-2" onClick={() => setModalHistorico(true)}><FaHistory /> Histórico</button>
      </div>
      {/* Modal Detalhe JSON */}
      {modalDetalhe && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-lg w-full flex flex-col items-center gap-3">
            <FaCog className="text-5xl text-gray-400 mb-2" />
            <div className="font-bold text-lg text-white mb-2">Configurações (JSON)</div>
            <pre className="bg-gray-800 text-gray-200 rounded-lg p-4 w-full text-xs overflow-x-auto max-h-64">{JSON.stringify(config, null, 2)}</pre>
            <button className="mt-4 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalDetalhe(false)}>Fechar</button>
          </div>
        </div>
      )}
      {/* Modal Histórico de Alterações */}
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
                  <span key={idx} className="text-gray-400 text-xs">{h.data} - <b>{h.campo}</b>: {h.valor}</span>
                ))
              )}
            </div>
            <button className="mt-4 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalHistorico(false)}>Fechar</button>
          </div>
        </div>
      )}
    </div>
  );
}
