"use client";
import React, { useState } from "react";
import { Mail, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function RecuperarSenhaPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus("");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/auth/recover-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#0b1425] via-[#0f172a] to-[#1a2540] p-4 relative overflow-hidden">
      {/* Glow radial forte nas laterais */}
      <div className="absolute inset-0 pointer-events-none z-[-1]">
        <div className="absolute top-[-70%] left-[-60%] w-[180%] h-[180%] bg-gradient-radial from-amber-500/22 via-transparent to-transparent blur-3xl animate-pulse-slow glow-radial-strong" />
        <div className="absolute bottom-[-70%] right-[-60%] w-[180%] h-[180%] bg-gradient-radial from-amber-500/18 via-transparent to-transparent blur-3xl animate-pulse-slow delay-2000 glow-radial-strong" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>
      <div className="relative w-full max-w-lg flex flex-col items-center justify-center z-10">
        <div className="w-full rounded-3xl shadow-[0_0_100px_rgba(0,0,0,0.8),inset_0_0_80px_rgba(0,0,0,0.6)] bg-glass-gold border border-amber-500/35 glow-gold-strong backdrop-blur-3xl px-8 py-12 animate-fade-in">
          <button
            type="button"
            className="mb-6 flex items-center gap-2 text-amber-300 hover:text-amber-200 font-bold text-sm"
            onClick={() => router.push('/login')}
          >
            <ArrowLeft className="w-4 h-4" /> Voltar ao login
          </button>
          <div className="flex flex-col items-center mb-8">
            <Mail className="w-12 h-12 text-amber-400 mb-2" />
            <h1 className="text-4xl font-black text-white text-glow-gold tracking-tighter uppercase mb-2">Recuperar Senha</h1>
            <p className="text-gray-300 text-base font-medium text-center max-w-xs">
              Informe seu e-mail para receber instruções de recuperação.
            </p>
          </div>
          <form className="w-full flex flex-col gap-6" onSubmit={handleSubmit}>
            <div className="group flex items-center bg-white/10 border border-gray-600/50 focus-within:border-amber-500/70 rounded-2xl px-5 py-4 shadow-sm transition-premium backdrop-blur-sm">
              <Mail className="w-5 h-5 text-gray-400 group-focus-within:text-amber-400 transition-colors" strokeWidth={2.5} />
              <input
                type="email"
                className="flex-1 bg-transparent outline-none text-white font-bold ml-3 placeholder-gray-500 text-sm"
                placeholder="Digite seu e-mail"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-500 text-white font-black text-sm tracking-wider flex items-center justify-center gap-3 hover:from-amber-500 hover:to-amber-400 glow-gold-strong-hover shadow-[0_15px_40px_rgba(245,158,11,0.4)] transition-premium disabled:opacity-70"
              disabled={loading}
            >
              {loading ? "Enviando..." : "Recuperar Senha"}
            </button>
          </form>
          {status === "success" && (
            <div className="flex flex-col items-center mt-8">
              <CheckCircle2 className="w-8 h-8 text-amber-400 mb-2" />
              <span className="text-amber-200 text-center font-semibold">Se o e-mail existir, você receberá instruções para recuperar sua senha.</span>
            </div>
          )}
          {status === "error" && (
            <div className="flex flex-col items-center mt-8">
              <span className="text-red-300 text-center font-semibold">Erro ao solicitar recuperação. Tente novamente.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
