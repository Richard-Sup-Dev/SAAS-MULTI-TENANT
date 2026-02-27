"use client";
import React, { useState } from "react";
import { FaQuestionCircle, FaBook, FaEnvelope, FaDiscord, FaRegLightbulb, FaSearch, FaRegCommentDots, FaRegCheckCircle, FaRegPlayCircle, FaServer, FaHistory } from "react-icons/fa";

// FAQ mock
const faqList = [
  {
    q: "Como redefinir minha senha?",
    a: "Acesse a tela de login, clique em 'Esqueci minha senha' e siga as instruções enviadas por e-mail."
  },
  {
    q: "Como adicionar membros à equipe?",
    a: "No menu 'Equipe', clique em 'Adicionar membro', preencha o e-mail e defina a permissão."
  },
  {
    q: "Quais planos estão disponíveis?",
    a: "Consulte a página de planos ou entre em contato para opções personalizadas."
  },
  {
    q: "Como acessar o suporte?",
    a: "Você pode enviar e-mail, acessar o Discord ou abrir um chamado pelo painel."
  }
];

const tutorialVideos = [
  { title: "Primeiros passos", url: "https://www.youtube.com/watch?v=mock1" },
  { title: "Como convidar equipe", url: "https://www.youtube.com/watch?v=mock2" },
  { title: "Configuração de segurança", url: "https://www.youtube.com/watch?v=mock3" }
];

export default function AjudaPage() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState("");
  const [feedbackSent, setFeedbackSent] = useState(false);

  // Filtro FAQ
  const filteredFaq = faqList.filter(f =>
    f.q.toLowerCase().includes(search.toLowerCase()) ||
    f.a.toLowerCase().includes(search.toLowerCase())
  );

  // Status mock
  const status = { online: true, lastIncident: "Nenhum incidente recente" };

  // Release notes mock
  const releaseNotes = [
    { date: "2026-02-01", desc: "Nova integração SSO e melhorias de segurança." },
    { date: "2026-01-15", desc: "Dashboard redesenhado e onboarding interativo." },
    { date: "2025-12-20", desc: "Correções de bugs e performance." }
  ];

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12 px-4">
      <div className="w-full max-w-3xl bg-gray-900 border border-gray-800 rounded-2xl shadow-xl p-8 flex flex-col items-center gap-8 animate-fade-in">
        {/* Título e busca */}
        <div className="flex flex-col items-center w-full gap-2">
          <div className="flex items-center gap-3 mb-2">
            <FaQuestionCircle className="text-blue-400 text-3xl" />
            <h1 className="text-2xl font-bold text-white">Central de Ajuda</h1>
          </div>
          <p className="text-gray-300 text-center max-w-lg mb-2">
            Precisa de suporte? Encontre respostas rápidas, dicas, documentação e canais de contato para tirar dúvidas sobre o SaaS PRO.
          </p>
          <div className="w-full max-w-md flex items-center gap-2 bg-gray-800 rounded-lg px-3 py-2 border border-gray-700 focus-within:ring-2 ring-blue-400">
            <FaSearch className="text-gray-400" />
            <input
              className="flex-1 bg-transparent outline-none text-gray-200 placeholder-gray-400"
              placeholder="Buscar dúvida, tópico ou palavra-chave..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              aria-label="Buscar na central de ajuda"
            />
          </div>
        </div>

        {/* Links rápidos */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <a href="https://docs.saaspro.mock" target="_blank" rel="noopener" className="flex items-center gap-3 p-4 rounded-lg bg-gray-800 hover:bg-blue-900 transition-all border border-gray-700 text-white" aria-label="Documentação oficial">
            <FaBook className="text-blue-300 text-xl" />
            <span className="font-semibold">Documentação oficial</span>
            <span className="ml-auto text-xs text-blue-200">Abrir</span>
          </a>
          <a href="mailto:suporte@saaspro.mock" className="flex items-center gap-3 p-4 rounded-lg bg-gray-800 hover:bg-green-900 transition-all border border-gray-700 text-white" aria-label="Contato por e-mail">
            <FaEnvelope className="text-green-300 text-xl" />
            <span className="font-semibold">Contato por e-mail</span>
            <span className="ml-auto text-xs text-green-200">Enviar</span>
          </a>
          <a href="https://discord.gg/saaspro" target="_blank" rel="noopener" className="flex items-center gap-3 p-4 rounded-lg bg-gray-800 hover:bg-indigo-900 transition-all border border-gray-700 text-white" aria-label="Comunidade Discord">
            <FaDiscord className="text-indigo-300 text-xl" />
            <span className="font-semibold">Comunidade Discord</span>
            <span className="ml-auto text-xs text-indigo-200">Entrar</span>
          </a>
          <a href="/dashboard/onboarding" className="flex items-center gap-3 p-4 rounded-lg bg-gray-800 hover:bg-yellow-900 transition-all border border-gray-700 text-white" aria-label="Guia de primeiros passos">
            <FaRegLightbulb className="text-yellow-300 text-xl" />
            <span className="font-semibold">Guia de primeiros passos</span>
            <span className="ml-auto text-xs text-yellow-200">Ver</span>
          </a>
        </div>

        {/* Status do sistema */}
        <div className="w-full flex items-center gap-3 bg-gray-800 border border-gray-700 rounded-lg p-4">
          <FaServer className={status.online ? "text-green-400 text-xl" : "text-red-400 text-xl"} />
          <span className="font-semibold text-white">Status do sistema:</span>
          <span className={status.online ? "text-green-300" : "text-red-300"}>{status.online ? "Online" : "Offline"}</span>
          <span className="ml-auto text-xs text-gray-400">{status.lastIncident}</span>
        </div>

        {/* FAQ */}
        <div className="w-full">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><FaQuestionCircle className="text-blue-400" /> Perguntas Frequentes</h2>
          <div className="flex flex-col gap-2">
            {filteredFaq.length === 0 && (
              <div className="text-gray-400 text-sm">Nenhuma dúvida encontrada.</div>
            )}
            {filteredFaq.map((f, idx) => (
              <div key={idx} className="bg-gray-800 border border-gray-700 rounded-lg">
                <button
                  className="w-full flex items-center justify-between px-4 py-3 text-left text-white font-semibold focus:outline-none focus:ring-2 focus:ring-blue-400"
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  aria-expanded={faqOpen === idx}
                  aria-controls={`faq-panel-${idx}`}
                >
                  {f.q}
                  <span>{faqOpen === idx ? "-" : "+"}</span>
                </button>
                {faqOpen === idx && (
                  <div id={`faq-panel-${idx}`} className="px-4 pb-3 text-gray-300 text-sm animate-fade-in">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tutoriais em vídeo */}
        <div className="w-full">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><FaRegPlayCircle className="text-yellow-400" /> Tutoriais em vídeo</h2>
          <div className="flex flex-col md:flex-row gap-4">
            {tutorialVideos.map((t, idx) => (
              <a key={idx} href={t.url} target="_blank" rel="noopener" className="flex items-center gap-2 p-3 rounded-lg bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white transition-all" aria-label={`Assistir: ${t.title}`}>
                <FaRegPlayCircle className="text-yellow-300 text-lg" />
                <span>{t.title}</span>
              </a>
            ))}
          </div>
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

        {/* Feedback rápido */}
        <div className="w-full">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><FaRegCommentDots className="text-green-400" /> Feedback rápido</h2>
          {!feedbackSent ? (
            <form className="flex flex-col md:flex-row gap-2" onSubmit={e => { e.preventDefault(); setFeedbackSent(true); }}>
              <input
                className="flex-1 rounded bg-gray-800 border border-gray-700 text-gray-200 px-3 py-2"
                placeholder="Deixe seu feedback, sugestão ou reporte um problema..."
                value={feedback}
                onChange={e => setFeedback(e.target.value)}
                aria-label="Campo de feedback"
                required
              />
              <button type="submit" className="px-4 py-2 rounded bg-green-700 hover:bg-green-800 text-white font-semibold transition-all shadow-sm focus:ring-2 focus:ring-green-400 flex items-center gap-2">
                Enviar <FaRegCheckCircle />
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-2 text-green-400 font-semibold"><FaRegCheckCircle /> Obrigado pelo feedback!</div>
          )}
        </div>

        {/* Chat ao vivo (opcional, comentar se não usar) */}
        {/* <div className="w-full">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><FaRegCommentDots className="text-blue-400" /> Suporte via chat</h2>
          <div className="text-gray-400 text-sm">Integração com chat ao vivo pode ser adicionada aqui (ex: Intercom, Tawk.to).</div>
        </div> */}

        <div className="text-xs text-gray-500 mt-6 text-center w-full" aria-label="Rodapé">Central de Ajuda SaaS PRO &copy; {new Date().getFullYear()}</div>
      </div>
    </div>
  );
}
