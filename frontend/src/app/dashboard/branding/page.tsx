"use client";
import { useState } from "react";
import { FaPalette, FaEdit, FaSave, FaEye, FaFileExport, FaFileImport, FaHistory, FaInfoCircle, FaTrashAlt } from "react-icons/fa";

type Branding = {
  logo: string | null;
  corPrimaria: string;
  corSecundaria: string;
  fonte: string;
  slogan: string;
};

const BRANDING_MOCK: Branding = {
  logo: null,
  corPrimaria: "#6366f1",
  corSecundaria: "#22d3ee",
  fonte: "Inter",
  slogan: "Sua marca, seu SaaS!",
};
const HISTORICO_MOCK = [
  { data: "2026-02-01 10:00", campo: "slogan", valor: "Sua marca, seu SaaS!" },
  { data: "2026-01-20 09:30", campo: "corPrimaria", valor: "#6366f1" },
];

export default function BrandingPage() {
  const [branding, setBranding] = useState<Branding>(BRANDING_MOCK);
  const [editando, setEditando] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [erro, setErro] = useState("");
  const [modalLogo, setModalLogo] = useState(false);
  const [modalHistorico, setModalHistorico] = useState(false);

  function handleSalvar(e) {
    e.preventDefault();
    setErro("");
    if (!branding.slogan.trim()) {
      setErro("O slogan é obrigatório.");
      return;
    }
    if (!/^#[0-9A-Fa-f]{6}$/.test(branding.corPrimaria) || !/^#[0-9A-Fa-f]{6}$/.test(branding.corSecundaria)) {
      setErro("Cor primária e secundária devem estar no formato hexadecimal.");
      return;
    }
    setEditando(false);
    setFeedback("Branding salvo com sucesso!");
    setTimeout(() => setFeedback("") , 2000);
  }
  function handleExportar() {
    setFeedback("Branding exportado (mock)!");
    setTimeout(() => setFeedback("") , 2000);
  }
  function handleImportar() {
    setFeedback("Branding importado (mock)!");
    setTimeout(() => setFeedback("") , 2000);
  }
  function handleRemoverLogo() {
    setBranding(b => ({ ...b, logo: null }));
    setFeedback("Logo removido!");
    setTimeout(() => setFeedback("") , 2000);
  }

  function handleLogoChange(e) {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setBranding(b => ({ ...b, logo: url }));
    }
  }

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <h1 className="text-2xl font-bold flex items-center gap-2"><FaPalette className="text-purple-400" /> Branding
          <a href="#" className="ml-2 text-gray-400 hover:text-purple-400" title="Saiba mais sobre branding"><FaInfoCircle /></a>
        </h1>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-900/20 text-blue-400 font-semibold shadow hover:bg-blue-700 hover:text-white transition" aria-label="Exportar branding" title="Exportar branding mock" onClick={handleExportar}><FaFileExport /> Exportar</button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-900/20 text-green-400 font-semibold shadow hover:bg-green-700 hover:text-white transition" aria-label="Importar branding" title="Importar branding mock" onClick={handleImportar}><FaFileImport /> Importar</button>
          <button className={`flex items-center gap-2 px-4 py-2 rounded-lg ${editando ? 'bg-green-600' : 'bg-gray-700'} text-white font-semibold shadow hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 transition`} aria-label={editando ? "Salvar branding" : "Editar branding"} onClick={() => editando ? setEditando(false) : setEditando(true)}>{editando ? <FaSave /> : <FaEdit />} {editando ? "Salvar" : "Editar"}</button>
        </div>
      </div>
      {feedback && <span className="text-green-400 font-semibold animate-fade-in mb-4 block" role="alert">{feedback}</span>}
      {erro && <span className="text-red-400 font-semibold animate-fade-in mb-4 block" role="alert">{erro}</span>}
      {/* Preview dinâmico */}
      <div className="mb-8 p-6 rounded-xl shadow-lg bg-gray-800 flex flex-col items-center gap-4" style={{ fontFamily: branding.fonte }}>
        <div className="flex items-center gap-4">
          {branding.logo ? (
            <img src={branding.logo} alt="Logo" className="w-16 h-16 rounded-full object-cover border-2 border-purple-500" />
          ) : (
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-purple-900 text-purple-300">Logo</div>
          )}
          <span className="text-2xl font-bold" style={{ color: branding.corPrimaria }}>{branding.slogan}</span>
        </div>
        <div className="flex gap-2 mt-2">
          <span className="px-3 py-1 rounded-lg font-semibold" style={{ background: branding.corPrimaria, color: '#fff' }}>Primária</span>
          <span className="px-3 py-1 rounded-lg font-semibold" style={{ background: branding.corSecundaria, color: '#222' }}>Secundária</span>
          <span className="px-3 py-1 rounded-lg font-semibold bg-gray-700 text-gray-200">Fonte: {branding.fonte}</span>
        </div>
      </div>
      <form className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-6 flex flex-col gap-4" onSubmit={handleSalvar} aria-label="Formulário de branding">
        <div className="flex flex-col gap-2 items-center">
          {branding.logo ? (
            <img src={branding.logo} alt="Logo" className="w-24 h-24 rounded-full object-cover border-2 border-purple-500 mb-2" />
          ) : (
            <div className="w-24 h-24 flex items-center justify-center rounded-full bg-purple-900 text-purple-300 mb-2">Logo</div>
          )}
          {editando && (
            <div className="flex gap-2 items-center">
              <label className="text-xs text-purple-300 cursor-pointer hover:underline">
                Trocar logo
                <input type="file" accept="image/*" className="hidden" onChange={handleLogoChange} />
              </label>
              {branding.logo && (
                <button type="button" className="px-2 py-1 rounded bg-red-700 text-white text-xs hover:bg-red-800 transition flex items-center gap-1" onClick={handleRemoverLogo}><FaTrashAlt /> Remover</button>
              )}
            </div>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-gray-300 font-semibold" htmlFor="corPrimaria">Cor Primária</label>
          <input id="corPrimaria" type="color" className="w-16 h-8 rounded-lg border border-gray-700" value={branding.corPrimaria} onChange={e => setBranding({ ...branding, corPrimaria: e.target.value })} disabled={!editando} />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-gray-300 font-semibold" htmlFor="corSecundaria">Cor Secundária</label>
          <input id="corSecundaria" type="color" className="w-16 h-8 rounded-lg border border-gray-700" value={branding.corSecundaria} onChange={e => setBranding({ ...branding, corSecundaria: e.target.value })} disabled={!editando} />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-gray-300 font-semibold" htmlFor="fonte">Fonte</label>
          <select id="fonte" className="rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={branding.fonte} onChange={e => setBranding({ ...branding, fonte: e.target.value })} disabled={!editando}>
            <option value="Inter">Inter</option>
            <option value="Roboto">Roboto</option>
            <option value="Montserrat">Montserrat</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-gray-300 font-semibold" htmlFor="slogan">Slogan</label>
          <input id="slogan" type="text" className="rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200" value={branding.slogan} onChange={e => setBranding({ ...branding, slogan: e.target.value })} disabled={!editando} aria-required="true" />
        </div>
        {editando && (
          <button type="submit" className="mt-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold transition flex items-center gap-2 justify-center"><FaSave /> Salvar</button>
        )}
      </form>
      <div className="flex gap-2 mt-8">
        <button className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition flex items-center gap-2" onClick={() => setModalLogo(true)}><FaEye /> Visualizar Branding JSON</button>
        <button className="px-4 py-2 rounded-lg bg-blue-900/20 text-blue-400 font-semibold shadow hover:bg-blue-700 hover:text-white transition flex items-center gap-2" onClick={() => setModalHistorico(true)}><FaHistory /> Histórico</button>
      </div>
      {/* Modal Branding JSON */}
      {modalLogo && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8 max-w-lg w-full flex flex-col items-center gap-3">
            <FaPalette className="text-5xl text-purple-400 mb-2" />
            <div className="font-bold text-lg text-white mb-2">Branding (JSON)</div>
            <pre className="bg-gray-800 text-gray-200 rounded-lg p-4 w-full text-xs overflow-x-auto max-h-64">{JSON.stringify(branding, null, 2)}</pre>
            <button className="mt-4 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition" onClick={() => setModalLogo(false)}>Fechar</button>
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
