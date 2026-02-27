"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Loader2, ArrowLeft } from "lucide-react";

interface ForgotFormProps {
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
  status: string;
  email: string;
  setEmail: (v: string) => void;
  onBack: () => void;
}

export default function ForgotForm({
  onSubmit,
  loading,
  status,
  email,
  setEmail,
  onBack,
}: ForgotFormProps) {
  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="w-full">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={itemVariants}
        transition={{ duration: 0.5 }}
      >
        <button
          type="button"
          className="mb-4 flex items-center gap-2 text-amber-300 hover:text-amber-200 font-bold text-sm"
          onClick={onBack}
        >
          <ArrowLeft className="w-4 h-4" /> Voltar ao login
        </button>
        <h2 className="text-3xl font-black mb-4 text-white text-glow-gold tracking-tighter uppercase">
          Recuperar Senha
        </h2>
        <p className="text-gray-300 mb-8 text-base font-medium">
          Informe seu e-mail para receber instruções de recuperação.
        </p>
      </motion.div>
      <form className="space-y-7" onSubmit={onSubmit}>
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
          <div className="relative flex items-center">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-400" />
            <input
              type="email"
              className="w-full rounded-lg bg-gray-800 border border-gray-700 text-gray-200 px-10 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500/30 text-base font-medium"
              placeholder="seu@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
        </motion.div>
        <motion.button
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          type="submit"
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-500 text-white font-black text-sm tracking-wider flex items-center justify-center gap-3 hover:from-amber-500 hover:to-amber-400 glow-gold-strong-hover shadow-[0_15px_40px_rgba(245,158,11,0.4)] transition-premium disabled:opacity-70"
          disabled={loading}
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <span>Enviar Instruções</span>}
        </motion.button>
        {status && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-amber-900/30 text-amber-200 p-4 rounded-2xl text-sm text-center font-medium border border-amber-500/30 shadow-md"
          >
            {status}
          </motion.div>
        )}
      </form>
    </div>
  );
}
