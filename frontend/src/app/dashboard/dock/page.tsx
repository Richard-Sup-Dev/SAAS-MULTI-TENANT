"use client";
import React, { useState } from "react";
import { FaBook, FaFileAlt, FaGithub, FaRegFilePdf, FaSearch, FaHistory, FaCode, FaPlayCircle, FaDiscord, FaRegLightbulb } from "react-icons/fa";

const docsLinks = [
  { label: "Documentação Geral", url: "https://docs.saaspro.mock", icon: <FaBook className="text-blue-400" /> },
  { label: "API Reference", url: "https://docs.saaspro.mock/api", icon: <FaFileAlt className="text-green-400" /> },
  { label: "Exemplos no GitHub", url: "https://github.com/saaspro/examples", icon: <FaGithub className="text-gray-300" /> },
  { label: "Manual em PDF", url: "https://docs.saaspro.mock/manual.pdf", icon: <FaRegFilePdf className="text-red-400" /> },
];

const releaseNotes = [
  { date: "2026-02-01", desc: "Nova integração SSO e melhorias de segurança." },
  { date: "2026-01-15", desc: "Dashboard redesenhado e onboarding interativo." },
  { date: "2025-12-20", desc: "Correções de bugs e performance." }
];

const faqIntegracao = [
  { q: "Como gerar uma API Key?", a: "Acesse a página de API, clique em 'Gerar' para criar uma nova chave." },
  { q: "Como usar o ambiente de homologação?", a: "Selecione 'Homologação' no seletor de ambiente na página de API." },
  { q: "Onde encontro exemplos de integração?", a: "Veja a seção de exemplos na página de API ou acesse o GitHub." }
];

const tutorialLinks = [
  { title: "Primeiros passos com a API", url: "https://www.youtube.com/watch?v=mock1" },
  { title: "Integração com Node.js", url: "https://www.youtube.com/watch?v=mock2" },
  { title: "Autenticação avançada", url: "https://www.youtube.com/watch?v=mock3" }
];

const sdkLinks = [
  { label: "SDK Node.js", url: "https://github.com/saaspro/sdk-node", icon: <FaCode className="text-green-400" /> },
  { label: "SDK Python", url: "https://github.com/saaspro/sdk-python", icon: <FaCode className="text-blue-400" /> },
  { label: "SDK Java", url: "https://github.com/saaspro/sdk-java", icon: <FaCode className="text-yellow-400" /> }
];

export default function DockPage() {
  const [search, setSearch] = useState("");
  const filteredFaq = faqIntegracao.filter(f =>
    f.q.toLowerCase().includes(search.toLowerCase()) ||
    f.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12 px-4">
      <div className="w-full max-w-2xl bg-gray-900 border border-gray-800 rounded-2xl shadow-xl p-8 flex flex-col items-center gap-8 animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <FaBook className="text-blue-400 text-3xl" />
          <h1 className="text-2xl font-bold text-white">Documentação & Dock</h1>
        </div>
        <p className="text-gray-300 text-center max-w-lg mb-4">
          Acesse toda a documentação, exemplos, manuais e recursos para desenvolvedores e usuários do SaaS PRO.
        </p>
        {/* Busca */}
        <div className="w-full max-w-md flex items-center gap-2 bg-gray-800 rounded-lg px-3 py-2 border border-gray-700 focus-within:ring-2 ring-blue-400 mb-4">
          <FaSearch className="text-gray-400" />
          <input
            className="flex-1 bg-transparent outline-none text-gray-200 placeholder-gray-400"
            placeholder="Buscar integração, tutorial, SDK..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            aria-label="Buscar na documentação"
          />
        </div>
        {/* Links principais */}
        <div className="w-full flex flex-col gap-4">
          {docsLinks.map((doc, idx) => (
            <a key={idx} href={doc.url} target="_blank" rel="noopener" className="flex items-center gap-3 p-4 rounded-lg bg-gray-800 hover:bg-blue-900 transition-all border border-gray-700 text-white" aria-label={doc.label}>
              {doc.icon}
              <span className="font-semibold">{doc.label}</span>
              <span className="ml-auto text-xs text-blue-200">Abrir</span>
            </a>
          ))}
        </div>
        {/* Release notes */}
        <div className="w-full">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><FaHistory className="text-gray-400" /> Novidades & Atualizações</h2>
          <ul className="text-gray-300 text-sm flex flex-col gap-1">
            {releaseNotes.map((r, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="text-xs text-gray-500">{r.date}</span>
                <span>{r.desc}</span>
              </li>
            ))}
          </ul>
        </div>
        {/* FAQ integração */}
        <div className="w-full">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><FaRegLightbulb className="text-yellow-400" /> FAQ Integração</h2>
          <div className="flex flex-col gap-2">
            {filteredFaq.length === 0 && (
              <div className="text-gray-400 text-sm">Nenhuma dúvida encontrada.</div>
            )}
            {filteredFaq.map((f, idx) => (
              <div key={idx} className="bg-gray-800 border border-gray-700 rounded-lg">
                <button
                  className="w-full flex items-center justify-between px-4 py-3 text-left text-white font-semibold focus:outline-none focus:ring-2 focus:ring-blue-400"
                  aria-expanded={false}
                >
                  {f.q}
                  <span>?</span>
                </button>
                <div className="px-4 pb-3 text-gray-300 text-sm animate-fade-in">
                  {f.a}
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Tutoriais */}
        <div className="w-full">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><FaPlayCircle className="text-green-400" /> Tutoriais</h2>
          <div className="flex flex-col md:flex-row gap-4">
            {tutorialLinks.map((t, idx) => (
              <a key={idx} href={t.url} target="_blank" rel="noopener" className="flex items-center gap-2 p-3 rounded-lg bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white transition-all" aria-label={`Assistir: ${t.title}`}>
                <FaPlayCircle className="text-green-400 text-lg" />
                <span>{t.title}</span>
              </a>
            ))}
          </div>
        </div>
        {/* SDKs */}
        <div className="w-full">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><FaCode className="text-blue-400" /> SDKs & Clientes</h2>
          <div className="flex flex-col gap-2">
            {sdkLinks.map((sdk, idx) => (
              <a key={idx} href={sdk.url} target="_blank" rel="noopener" className="flex items-center gap-3 p-3 rounded-lg bg-gray-800 hover:bg-blue-900 border border-gray-700 text-white transition-all" aria-label={sdk.label}>
                {sdk.icon}
                <span className="font-semibold">{sdk.label}</span>
                <span className="ml-auto text-xs text-blue-200">Abrir</span>
              </a>
            ))}
          </div>
        </div>
        {/* Canal de suporte técnico */}
        <div className="w-full">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><FaDiscord className="text-indigo-400" /> Suporte técnico</h2>
          <a href="https://discord.gg/saaspro-dev" target="_blank" rel="noopener" className="flex items-center gap-3 p-4 rounded-lg bg-gray-800 hover:bg-indigo-900 transition-all border border-gray-700 text-white" aria-label="Canal de suporte técnico">
            <FaDiscord className="text-indigo-400 text-xl" />
            <span className="font-semibold">Canal Discord para desenvolvedores</span>
            <span className="ml-auto text-xs text-indigo-200">Entrar</span>
          </a>
        </div>
      </div>
    </div>
  );
}
