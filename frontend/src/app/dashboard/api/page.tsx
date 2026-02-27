"use client";
import React, { useState } from "react";
import { FaPlug, FaKey, FaBook, FaCode, FaCopy, FaTrash, FaHistory, FaShieldAlt, FaExchangeAlt, FaPlayCircle } from "react-icons/fa";

const apiExamples = [
  {
    title: "Autenticação via API Key",
    code: `curl -H 'Authorization: Bearer SUA_API_KEY' https://api.saaspro.mock/v1/empresa`
  },
  {
    title: "Listar clientes",
    code: `GET /v1/clientes\nAuthorization: Bearer SUA_API_KEY`
  },
  {
    title: "Criar tarefa",
    code: `POST /v1/tarefas\nBody: {\"titulo\":\"Nova tarefa\"}`
  }
];

const apiHistory = [
  { date: "2026-02-05", endpoint: "/v1/clientes", method: "GET", status: 200, ip: "192.168.1.10" },
  { date: "2026-02-05", endpoint: "/v1/tarefas", method: "POST", status: 201, ip: "192.168.1.10" },
  { date: "2026-02-04", endpoint: "/v1/empresa", method: "GET", status: 200, ip: "192.168.1.10" }
];

const rateLimit = { used: 1200, max: 5000 };

const playgroundUrl = "https://swagger.saaspro.mock";

const securityTips = [
  "Nunca compartilhe sua API Key publicamente.",
  "Use HTTPS para todas as requisições.",
  "Revogue chaves não utilizadas regularmente.",
  "Implemente controle de acesso e logs."
];

export default function ApiPage() {
  const [apiKey, setApiKey] = useState("sk-demo-1234567890");
  const [env, setEnv] = useState("produção");
  const [revoked, setRevoked] = useState(false);

  function handleGenerate() {
    setApiKey("sk-demo-" + Math.random().toString(36).slice(2, 12));
    setRevoked(false);
  }
  function handleRevoke() {
    setApiKey("");
    setRevoked(true);
  }

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12 px-4">
      <div className="w-full max-w-4xl bg-gray-900 border border-gray-800 rounded-2xl shadow-xl p-8 flex flex-col items-center gap-8 animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <FaPlug className="text-green-400 text-3xl" />
          <h1 className="text-2xl font-bold text-white">API & Integração</h1>
        </div>
        <p className="text-gray-300 text-center max-w-lg mb-4">
          Integre sistemas externos ao SaaS PRO usando nossa API RESTful. Veja exemplos, documentação e gere sua chave de acesso.
        </p>
        {/* Seletor de ambiente */}
        <div className="w-full flex items-center gap-2 mb-4">
          <FaExchangeAlt className="text-blue-400 text-lg" />
          <span className="text-white font-semibold">Ambiente:</span>
          <select className="bg-gray-800 border border-gray-700 text-gray-200 rounded px-2 py-1" value={env} onChange={e => setEnv(e.target.value)}>
            <option value="produção">Produção</option>
            <option value="homologação">Homologação</option>
          </select>
        </div>
        {/* API Key */}
        <div className="w-full flex flex-col gap-2">
          <div className="flex items-center gap-2 bg-gray-800 border border-gray-700 rounded-lg p-4">
            <FaKey className="text-yellow-400 text-xl" />
            <span className="font-semibold text-white">Sua API Key:</span>
            {apiKey ? (
              <span className="ml-2 px-2 py-1 rounded bg-gray-700 text-green-300 font-mono select-all">{apiKey}</span>
            ) : (
              <span className="ml-2 px-2 py-1 rounded bg-gray-700 text-red-300 font-mono select-all">Revogada</span>
            )}
            <button className="ml-2 px-2 py-1 rounded bg-gray-700 hover:bg-gray-600 text-gray-200 text-xs flex items-center gap-1" onClick={()=>navigator.clipboard.writeText(apiKey)} disabled={!apiKey} title="Copiar API Key"><FaCopy />Copiar</button>
            <button className="ml-2 px-2 py-1 rounded bg-red-700 hover:bg-red-800 text-white text-xs flex items-center gap-1" onClick={handleRevoke} disabled={!apiKey} title="Revogar API Key"><FaTrash />Revogar</button>
            <button className="ml-2 px-2 py-1 rounded bg-green-700 hover:bg-green-800 text-white text-xs flex items-center gap-1" onClick={handleGenerate} title="Gerar nova API Key"><FaKey />Gerar</button>
          </div>
          <a href="https://docs.saaspro.mock/api" target="_blank" rel="noopener" className="flex items-center gap-2 p-3 rounded-lg bg-gray-800 hover:bg-blue-900 border border-gray-700 text-white transition-all w-fit" aria-label="Documentação da API">
            <FaBook className="text-blue-300 text-lg" />
            <span>Documentação completa</span>
          </a>
        </div>
        {/* Limite de uso */}
        <div className="w-full flex items-center gap-2 bg-gray-800 border border-gray-700 rounded-lg p-4">
          <span className="font-semibold text-white">Limite de uso:</span>
          <span className="text-green-300">{rateLimit.used} / {rateLimit.max} requisições</span>
        </div>
        {/* Avisos de segurança */}
        <div className="w-full">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><FaShieldAlt className="text-yellow-400" /> Segurança & Boas Práticas</h2>
          <ul className="text-gray-300 text-sm flex flex-col gap-1">
            {securityTips.map((tip, idx) => (
              <li key={idx} className="flex items-center gap-2"><FaShieldAlt className="text-yellow-400" /> {tip}</li>
            ))}
          </ul>
        </div>
        {/* Playground */}
        <div className="w-full">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><FaPlayCircle className="text-green-400" /> Playground interativo</h2>
          <a href={playgroundUrl} target="_blank" rel="noopener" className="flex items-center gap-2 p-3 rounded-lg bg-gray-800 hover:bg-green-900 border border-gray-700 text-white transition-all w-fit" aria-label="Abrir playground">
            <FaPlayCircle className="text-green-400 text-lg" />
            <span>Testar requisições (Swagger)</span>
          </a>
        </div>
        {/* Histórico de uso */}
        <div className="w-full">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><FaHistory className="text-gray-400" /> Histórico de uso</h2>
          <table className="w-full text-xs text-gray-300 bg-gray-800 rounded-lg border border-gray-700">
            <thead>
              <tr>
                <th className="px-2 py-1">Data</th>
                <th className="px-2 py-1">Endpoint</th>
                <th className="px-2 py-1">Método</th>
                <th className="px-2 py-1">Status</th>
                <th className="px-2 py-1">IP</th>
              </tr>
            </thead>
            <tbody>
              {apiHistory.map((h, idx) => (
                <tr key={idx} className="border-t border-gray-700">
                  <td className="px-2 py-1">{h.date}</td>
                  <td className="px-2 py-1">{h.endpoint}</td>
                  <td className="px-2 py-1">{h.method}</td>
                  <td className="px-2 py-1">{h.status}</td>
                  <td className="px-2 py-1">{h.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Exemplos de uso */}
        <div className="w-full">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><FaCode className="text-green-400" /> Exemplos de uso</h2>
          <div className="flex flex-col gap-3">
            {apiExamples.map((ex, idx) => (
              <div key={idx} className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                <div className="font-semibold text-white mb-1">{ex.title}</div>
                <pre className="bg-gray-900 rounded p-2 text-green-300 text-xs overflow-x-auto whitespace-pre-wrap">{ex.code}</pre>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
