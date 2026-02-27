"use client";
import React, { useState, useEffect } from "react";
import { FaRobot, FaTimes, FaPaperPlane, FaLightbulb, FaMicrophone, FaVolumeUp, FaRegSmile, FaRegFrown, FaBook, FaBolt, FaGlobe, FaBell } from "react-icons/fa";

const faqLinks = [
  { label: "FAQ Segurança", url: "/dashboard/ajuda" },
  { label: "FAQ Integração", url: "/dashboard/dock" }
];

const languages = ["pt-BR", "en-US", "es-ES"];

// Busca sugestões, respostas e notificações do backend
async function fetchSuggestions(path: string) {
  try {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/assistant/suggestions?path=${encodeURIComponent(path)}`, {
      headers: { Authorization: token ? `Bearer ${token}` : '' }
    });
    if (res.ok) return await res.json();
  } catch {}
  return [];
}

async function fetchNotifications() {
  try {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/notifications`, {
      headers: { Authorization: token ? `Bearer ${token}` : '' }
    });
    if (res.ok) return await res.json();
  } catch {}
  return [];
}

async function fetchAssistantResponse(input: string, lang: string) {
  try {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/assistant/ask`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : ''
      },
      body: JSON.stringify({ question: input, lang })
    });
    if (res.ok) {
      const data = await res.json();
      return data.answer || "Ainda estou aprendendo! Pergunte sobre funcionalidades, dicas ou integrações.";
    }
  } catch {}
  return "Ainda estou aprendendo! Pergunte sobre funcionalidades, dicas ou integrações.";
}

const languages = ["pt-BR", "en-US", "es-ES"];



  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("ia-messages");
    return saved ? JSON.parse(saved) : [{ from: "ia", text: "Olá! Sou sua IA inteligente. Como posso ajudar hoje?" }];
  });
  const [lang, setLang] = useState(languages[0]);
  const [showVoice, setShowVoice] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [avatarAnim, setAvatarAnim] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const path = typeof window !== "undefined" ? window.location.pathname : "";

  useEffect(() => {
    localStorage.setItem("ia-messages", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    fetchSuggestions(path).then(setSuggestions);
    fetchNotifications().then(setNotifications);
  }, [path]);

  async function handleSend() {
    if (!input.trim()) return;
    setMessages([...messages, { from: "user", text: input }]);
    setAvatarAnim(true);
    const answer = await fetchAssistantResponse(input, lang);
    setMessages(msgs => [...msgs, { from: "ia", text: answer }]);
    setAvatarAnim(false);
    setInput("");
  }

  function handleSuggestion(s) {
    setInput(s);
  }

  function handleLangChange() {
    const idx = languages.indexOf(lang);
    setLang(languages[(idx + 1) % languages.length]);
  }

  function handleVoice() {
    setShowVoice(true);
    setTimeout(() => {
      setMessages(msgs => [...msgs, { from: "user", text: "(áudio enviado)" }, { from: "ia", text: "Recebi seu áudio! Ainda não entendo voz, mas logo vou responder por áudio também." }]);
      setShowVoice(false);
    }, 1200);
  }

  function handleFeedback(useful) {
    setMessages(msgs => [...msgs, { from: "ia", text: useful ? "Obrigado pelo feedback!" : "Vou melhorar minhas respostas." }]);
  }

  function handleNotif() {
    setShowNotif(!showNotif);
  }

  return (
    <div>
      {/* Botão flutuante */}
      {!open && (
        <button
          className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-blue-700 to-purple-700 rounded-full p-4 shadow-lg flex items-center gap-2 text-white hover:bg-blue-800 transition-all"
          onClick={() => setOpen(true)}
          title="Abrir assistente inteligente"
        >
          <span className={avatarAnim ? "animate-spin" : ""}><FaRobot className="text-yellow-300 text-2xl" /></span>
          <span className="font-semibold hidden md:block">IA Ajuda</span>
          <span className="ml-2"><FaBell className="text-yellow-400 animate-pulse" /></span>
        </button>
      )}
      {/* Widget */}
      {open && (
        <div className="fixed bottom-6 right-6 z-50 w-[370px] max-w-[90vw] bg-white/10 backdrop-blur-lg border border-blue-500/30 rounded-3xl shadow-2xl flex flex-col animate-fade-in transition-all duration-300">
          <div className="flex items-center justify-between p-4 border-b border-blue-500/20 bg-gradient-to-r from-blue-700/80 to-purple-700/80 rounded-t-3xl">
            <div className="flex items-center gap-3">
              {/* Avatar 3D mock */}
              <span className={avatarAnim ? "animate-bounce" : ""}>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-300 via-purple-400 to-blue-400 flex items-center justify-center shadow-lg border-2 border-white/30">
                  <FaRobot className="text-white text-2xl drop-shadow-lg" />
                </div>
              </span>
              <span className="font-bold text-white text-lg tracking-wide drop-shadow">IA Assistente</span>
              <button className="ml-2 text-blue-200 hover:text-blue-400" onClick={handleLangChange} title="Trocar idioma"><FaGlobe /></button>
            </div>
            <button className="text-gray-200 hover:text-red-400" onClick={() => setOpen(false)} title="Fechar"><FaTimes /></button>
          </div>
          {/* Notificações inteligentes */}
          <div className="flex items-center gap-2 px-4 py-2 border-b border-blue-500/20 bg-white/10">
            <FaBell className="text-yellow-400" />
            <button className="text-xs text-blue-200 hover:text-blue-400 underline" onClick={handleNotif}>Ver notificações</button>
            {showNotif && (
              <div className="absolute bottom-24 right-6 bg-white/20 backdrop-blur-lg border border-blue-500/30 rounded-xl p-3 shadow-xl w-[300px]">
                <div className="font-bold text-white mb-2">Notificações</div>
                <ul className="text-xs text-gray-200 flex flex-col gap-1">
                  {notifications.map((n, idx) => (
                    <li key={idx} className="flex items-center gap-2"><span className="text-blue-200">{n.date}</span> {n.msg}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-2 p-4 h-[220px] overflow-y-auto">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.from === "ia" ? "justify-start" : "justify-end"}`}>
                <div className={`px-3 py-2 rounded-xl text-sm shadow-md transition-all duration-200 ${m.from === "ia" ? "bg-gradient-to-r from-blue-700/80 to-purple-700/80 text-white" : "bg-white/20 text-blue-100"}`}>{m.text}</div>
                {m.from === "ia" && idx === messages.length - 1 && (
                  <div className="flex gap-1 ml-2">
                    <button className="text-xs text-green-300 hover:text-green-400" onClick={()=>handleFeedback(true)} title="Foi útil"><FaRegSmile /></button>
                    <button className="text-xs text-red-300 hover:text-red-400" onClick={()=>handleFeedback(false)} title="Não foi útil"><FaRegFrown /></button>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-2 p-4 border-t border-blue-500/20 bg-white/10 rounded-b-3xl">
            <div className="flex gap-2">
              <input
                className="flex-1 rounded-xl bg-white/20 border border-blue-500/30 text-blue-100 px-3 py-2 placeholder-blue-200 focus:ring-2 focus:ring-blue-400 transition-all"
                placeholder={lang === "pt-BR" ? "Pergunte algo..." : lang === "en-US" ? "Ask something..." : "Pregunta algo..."}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSend()}
                aria-label="Campo de pergunta para IA"
              />
              <button className="px-3 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold flex items-center gap-1 shadow-md" onClick={handleSend} title="Enviar pergunta"><FaPaperPlane /></button>
              <button className="px-3 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-semibold flex items-center gap-1 shadow-md" onClick={handleVoice} title="Enviar áudio"><FaMicrophone /></button>
            </div>
            {showVoice && (
              <div className="flex items-center gap-2 text-xs text-purple-300 mt-2 animate-pulse"><FaVolumeUp /> Gravando áudio...</div>
            )}
            <div className="flex flex-wrap gap-2 mt-2">
              {suggestions.map((s, idx) => (
                <button key={idx} className="px-2 py-1 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs flex items-center gap-1 shadow-md" onClick={() => handleSuggestion(s)} title="Sugestão IA"><FaLightbulb /> {s}</button>
              ))}
              {/* Integração FAQ/docs */}
              {faqLinks.map((f, idx) => (
                <a key={idx} href={f.url} className="px-2 py-1 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs flex items-center gap-1 shadow-md" title="FAQ/Docs"><FaBook /> {f.label}</a>
              ))}

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
