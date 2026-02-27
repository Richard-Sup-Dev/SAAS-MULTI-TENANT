"use client";
import React, { useState } from "react";

export default function RecuperarSenhaPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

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
        setStatus("Se o e-mail existir, você receberá instruções para recuperar sua senha.");
      } else {
        setStatus("Erro ao solicitar recuperação. Tente novamente.");
      }
    } catch {
      setStatus("Erro de conexão. Tente novamente.");
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12 px-4">
      <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl shadow-xl p-8 flex flex-col items-center gap-8 animate-fade-in">
        <h1 className="text-2xl font-bold text-white mb-4">Recuperar Senha</h1>
        <form className="w-full flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="email"
            className="rounded bg-gray-800 border border-gray-700 text-gray-200 px-3 py-2"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <button
            type="submit"
            className="px-4 py-2 rounded bg-blue-700 hover:bg-blue-800 text-white font-semibold transition-all shadow-sm focus:ring-2 focus:ring-blue-400"
            disabled={loading}
          >
            {loading ? "Enviando..." : "Recuperar Senha"}
          </button>
        </form>
        {status && <div className="text-sm text-gray-300 mt-2 text-center">{status}</div>}
      </div>
    </div>
  );
}
