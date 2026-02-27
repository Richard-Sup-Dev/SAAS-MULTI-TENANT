"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UserPlus, LogIn, ArrowRight, ArrowLeft, ShieldCheck } from "lucide-react";

interface OverlayProps {
  mode: "login" | "register";
  onSwitch: () => void;
}

export default function Overlay({ mode, onSwitch }: OverlayProps) {
  return (
    <div className="relative w-full h-full flex flex-col justify-center items-center text-white px-6 py-8 md:px-10 md:py-12 overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1a2540] to-[#2a3a5a]">
      
      {/* Glow radial interno forte e dourado (luz vazando como no cadastro) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-radial from-amber-500/25 via-transparent to-transparent blur-3xl opacity-80 animate-pulse-slow" />
        <div className="absolute inset-0 bg-gradient-radial from-amber-500/15 via-transparent to-transparent blur-2xl opacity-70 animate-pulse-slow delay-3000" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center w-full max-w-sm text-center"
        >
          {/* Ícone flutuante SOLTO, sem caixinha, igual ao cadastro */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="mb-8"
          >
            {mode === "login" ? (
              <UserPlus 
                className="w-16 h-16 text-amber-400 drop-shadow-[0_0_30px_rgba(245,158,11,0.9)]" 
                strokeWidth={1.5} 
              />
            ) : (
              <LogIn 
                className="w-16 h-16 text-amber-400 drop-shadow-[0_0_30px_rgba(245,158,11,0.9)]" 
                strokeWidth={1.5} 
              />
            )}
          </motion.div>
          
          {/* Título com glow forte, tamanho igual ao cadastro */}
          <h3 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter uppercase text-glow-gold drop-shadow-[0_0_25px_rgba(245,158,11,0.7)]">
            {mode === "login" ? "NOVO POR AQUI?" : "BEM-VINDO!"}
          </h3>
          
          <p className="mb-8 text-gray-200 text-base md:text-lg font-medium leading-relaxed max-w-xs">
            {mode === "login" 
              ? "Crie sua conta agora e escale sua operação com nossa tecnologia de ponta." 
              : "Acesse seu painel para continuar sua jornada de crescimento conosco."
            }
          </p>

          {/* Botão compacto, igual ao do cadastro */}
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={onSwitch}
            className="group px-8 md:px-12 py-4 md:py-5 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-500 text-white font-black text-sm md:text-base tracking-wider flex items-center justify-center gap-3 hover:from-amber-500 hover:to-amber-400 glow-gold-strong-hover shadow-[0_15px_40px_rgba(245,158,11,0.4)] transition-premium"
          >
            {mode === "login" ? (
              <>
                Criar minha conta
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </>
            ) : (
              <>
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform" />
                Voltar ao login
              </>
            )}
          </motion.button>
          
          {/* Rodapé pequeno e discreto */}
          <div className="mt-10 flex items-center gap-2 text-white/50 text-xs uppercase tracking-wider font-bold">
            <ShieldCheck className="w-4 h-4 text-amber-400/80" />
            <span>Plataforma Segura & Encriptada</span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Brilhos de canto dourados suaves */}
      <div className="absolute -bottom-32 -right-32 w-64 h-64 md:w-96 md:h-96 bg-amber-500/6 rounded-full blur-[100px] md:blur-[140px]" />
      <div className="absolute -top-32 -left-32 w-64 h-64 md:w-96 md:h-96 bg-amber-500/6 rounded-full blur-[100px] md:blur-[140px]" />
    </div>
  );
}