"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, Lock, Loader2, ArrowRight } from "lucide-react";

interface LoginFormProps {
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
  error: string;
  email: string;
  password: string;
  setEmail: (v: string) => void;
  setPassword: (v: string) => void;
}

export default function LoginForm({ 
  onSubmit, 
  loading, 
  error, 
  email, 
  password, 
  setEmail, 
  setPassword 
}: LoginFormProps) {
  const router = useRouter();
  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0 }
  };

  const handleForgotPassword = () => {
    router.push("/recuperar-senha");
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
          LOGIN
        </h2>
        <p className="text-gray-300 mb-12 text-base font-medium">
          Gerencie seu workspace com eficiência.
        </p>
      </motion.div>

      <form className="space-y-7" onSubmit={onSubmit}>
        {/* Campo de E-mail */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          transition={{ delay: 0.1 }}
          className="flex flex-col gap-2"
        >
          <label className="text-xs font-black text-gray-300 uppercase tracking-widest ml-1">
            E-mail Profissional
          </label>
          <div className="group flex items-center bg-white/10 border border-gray-600/50 focus-within:border-amber-500/70 rounded-2xl px-5 py-4 shadow-sm transition-premium backdrop-blur-sm">
            <Mail className="w-5 h-5 text-gray-400 group-focus-within:text-amber-400 transition-colors" strokeWidth={2.5} />
            <input 
              type="email" 
              className="flex-1 bg-transparent outline-none text-white font-bold ml-3 placeholder-gray-500 text-sm" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
              placeholder="exemplo@empresa.com" 
            />
          </div>
        </motion.div>

        {/* Campo de Senha */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          transition={{ delay: 0.2 }}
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
              onChange={e => setPassword(e.target.value)} 
              required 
              minLength={6} 
              placeholder="••••••••" 
            />
          </div>
        </motion.div>

        <div className="flex items-center justify-between px-1">
          <label className="flex items-center gap-2 cursor-pointer select-none text-sm font-medium text-gray-400 hover:text-amber-300 transition-colors">
            <input 
              type="checkbox" 
              className="w-5 h-5 rounded-md border-gray-600 text-amber-500 focus:ring-amber-500/30 accent-amber-500" 
            />
            Manter conectado
          </label>
          <button
            type="button"
            className="text-sm font-black text-amber-300 uppercase tracking-tighter hover:text-amber-200 transition-opacity underline decoration-amber-500 decoration-2"
            onClick={handleForgotPassword}
          >
            Recuperar Senha
          </button>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-red-900/30 text-red-300 p-4 rounded-2xl text-sm text-center font-medium border border-red-500/30 shadow-md"
          >
            {error}
          </motion.div>
        )}

        {/* Botão Premium com gradiente âmbar e glow forte */}
        <motion.button 
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          type="submit" 
          className="group w-full py-5 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-500 text-white font-black text-sm tracking-wider flex items-center justify-center gap-3 hover:from-amber-500 hover:to-amber-400 glow-gold-strong-hover shadow-[0_15px_40px_rgba(245,158,11,0.4)] transition-premium disabled:opacity-70"
          disabled={loading}
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              <span>CONECTAR AGORA</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={3} />
            </>
          )}
        </motion.button>
      </form>
    </div>
  );
}