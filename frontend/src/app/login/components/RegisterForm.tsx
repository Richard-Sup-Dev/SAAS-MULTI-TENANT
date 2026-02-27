"use client";

import React from "react";
import { motion } from "framer-motion";
import { User, Mail, Lock, Loader2, CheckCircle2 } from "lucide-react";

interface RegisterFormProps {
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
  error: string;
  name: string;
  email: string;
  password: string;
  companyName: string;
  code: string;              // alterei para não-opcional (valor vazio é ok)
  codeSent: boolean;
  sendingCode: boolean;
  onSendCode: () => void;    // tornei obrigatório (ou use ? e verifique)
  terms: boolean;            // ← adicionado aqui!
  setName: (v: string) => void;
  setEmail: (v: string) => void;
  setPassword: (v: string) => void;
  setCompanyName: (v: string) => void;
  setCode: (v: string) => void;
  setTerms: (v: boolean) => void;
}

export default function RegisterForm({
  onSubmit,
  loading,
  error,
  name,
  email,
  password,
  companyName,
  code = "",               // default para evitar undefined
  codeSent = false,
  sendingCode = false,
  onSendCode,
  terms,
  setName,
  setEmail,
  setPassword,
  setCompanyName,
  setCode,
  setTerms,
}: RegisterFormProps) {

  const itemVariants = {
    hidden: { opacity: 0, x: 15 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="w-full">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={itemVariants}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-5xl font-black mb-4 text-white text-glow-gold tracking-tighter uppercase">
          CRIAR CONTA
        </h2>
        <p className="text-gray-300 mb-10 text-base font-medium">
          Comece hoje sua jornada de crescimento.
        </p>
      </motion.div>

      <form className="space-y-7" onSubmit={onSubmit}>
        {/* Nome Completo */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          transition={{ delay: 0.1 }}
          className="flex flex-col gap-2"
        >
          <label className="text-xs font-black text-gray-300 uppercase tracking-widest ml-1">
            Nome Completo
          </label>
          <div className="group flex items-center bg-white/10 border border-gray-600/50 focus-within:border-amber-500/70 rounded-2xl px-5 py-4 shadow-sm transition-premium backdrop-blur-sm">
            <User className="w-5 h-5 text-gray-400 group-focus-within:text-amber-400 transition-colors" strokeWidth={2.5} />
            <input
              type="text"
              className="flex-1 bg-transparent outline-none text-white font-bold ml-3 placeholder-gray-500 text-sm"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Ex: João Silva"
            />
          </div>
        </motion.div>

        {/* Nome da Empresa */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          transition={{ delay: 0.15 }}
          className="flex flex-col gap-2"
        >
          <label className="text-xs font-black text-gray-300 uppercase tracking-widest ml-1">
            Nome da Empresa
          </label>
          <div className="group flex items-center bg-white/10 border border-gray-600/50 focus-within:border-amber-500/70 rounded-2xl px-5 py-4 shadow-sm transition-premium backdrop-blur-sm">
            <User className="w-5 h-5 text-gray-400 group-focus-within:text-amber-400 transition-colors" strokeWidth={2.5} />
            <input
              type="text"
              className="flex-1 bg-transparent outline-none text-white font-bold ml-3 placeholder-gray-500 text-sm"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              required
              placeholder="Ex: Minha Empresa Ltda"
            />
          </div>
        </motion.div>

        {/* E-mail + botão enviar código */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          transition={{ delay: 0.2 }}
          className="flex flex-col gap-2"
        >
          <label className="text-xs font-black text-gray-300 uppercase tracking-widest ml-1">
            E-mail Profissional
          </label>
          <div className="flex gap-2">
            <div className="group flex items-center flex-1 bg-white/10 border border-gray-600/50 focus-within:border-amber-500/70 rounded-2xl px-5 py-4 shadow-sm transition-premium backdrop-blur-sm">
              <Mail className="w-5 h-5 text-gray-400 group-focus-within:text-amber-400 transition-colors" strokeWidth={2.5} />
              <input
                type="email"
                className="flex-1 bg-transparent outline-none text-white font-bold ml-3 placeholder-gray-500 text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="exemplo@empresa.com"
              />
            </div>
            <button
              type="button"
              className="px-4 py-2 rounded-xl bg-amber-600 text-white font-bold text-xs disabled:opacity-60 hover:bg-amber-500 transition-colors"
              disabled={sendingCode || !email.trim()}
              onClick={onSendCode}
            >
              {sendingCode ? "Enviando..." : codeSent ? "Reenviar" : "Enviar código"}
            </button>
          </div>
          {codeSent && (
            <span className="text-xs text-amber-300 mt-1 ml-1">
              Código enviado para o e-mail informado.
            </span>
          )}
        </motion.div>

        {/* Código de Verificação */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          transition={{ delay: 0.22 }}
          className="flex flex-col gap-2"
        >
          <label className="text-xs font-black text-gray-300 uppercase tracking-widest ml-1">
            Código de Verificação
          </label>
          <input
            type="text"
            className="bg-white/10 border border-gray-600/50 focus:border-amber-500/70 rounded-2xl px-5 py-4 text-white font-bold placeholder-gray-500 text-sm outline-none"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
            placeholder="Digite o código enviado por e-mail"
            maxLength={6}
            inputMode="numeric"
          />
        </motion.div>

        {/* Senha */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          transition={{ delay: 0.3 }}
          className="flex flex-col gap-2"
        >
          <label className="text-xs font-black text-gray-300 uppercase tracking-widest ml-1">
            Senha de Acesso
          </label>
          <div className="group flex items-center bg-white/10 border border-gray-600/50 focus-within:border-amber-500/70 rounded-2xl px-5 py-4 shadow-sm transition-premium backdrop-blur-sm">
            <Lock className="w-5 h-5 text-gray-400 group-focus-within:text-amber-400 transition-colors" strokeWidth={2.5} />
            <input
              type="password"
              className="flex-1 bg-transparent outline-none text-white font-bold ml-3 placeholder-gray-500 text-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              placeholder="Mínimo 6 caracteres"
            />
          </div>
        </motion.div>

        {/* Termos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-start gap-3 px-1 pt-4"
        >
          <input
            id="terms"
            type="checkbox"
            checked={terms}
            onChange={(e) => setTerms(e.target.checked)}
            className="w-5 h-5 mt-0.5 rounded border-amber-500/50 text-amber-500 focus:ring-amber-500/30 accent-amber-500 cursor-pointer"
            required
          />
          <label htmlFor="terms" className="text-xs font-medium text-gray-300 cursor-pointer leading-tight">
            EU ACEITO OS{" "}
            <span className="text-amber-300 underline decoration-amber-500 decoration-2">TERMOS DE USO</span> E A<br />
            <span className="text-amber-300 underline decoration-amber-500 decoration-2">POLÍTICA DE PRIVACIDADE</span>.
          </label>
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-red-900/40 text-red-200 p-4 rounded-2xl text-sm text-center font-medium border border-red-500/40 shadow-md"
          >
            {error}
          </motion.div>
        )}

        <motion.button
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          type="submit"
          disabled={loading}
          className="group w-full py-5 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-500 text-white font-black text-sm tracking-wider flex items-center justify-center gap-3 hover:from-amber-500 hover:to-amber-400 glow-gold-strong-hover shadow-[0_15px_40px_rgba(245,158,11,0.4)] transition-premium disabled:opacity-70 mt-8"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              <span>FINALIZAR CADASTRO</span>
              <CheckCircle2 className="w-5 h-5 group-hover:scale-110 transition-transform" strokeWidth={3} />
            </>
          )}
        </motion.button>

        {/* Botão mobile – você pode conectar ao setMode depois */}
        <button
          type="button"
          className="md:hidden w-full text-sm font-black text-amber-300 uppercase tracking-tighter pt-6 hover:text-amber-200 transition-opacity"
          // onClick={() => setMode("login")}  ← descomente se tiver acesso ao setMode
        >
          Já possui conta? <span className="underline decoration-amber-500 decoration-2">Entrar</span>
        </button>
      </form>
    </div>
  );
}