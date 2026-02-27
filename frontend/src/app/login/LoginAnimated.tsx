"use client";

import React from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import Overlay from "./components/Overlay";
import { useLoginLogic } from "./hooks/useLoginLogic";

export default function LoginAnimated() {
  const logic = useLoginLogic();

  const {
    mode = "login",
    setMode = () => {},
    login = { email: "", password: "" },
    setLogin = () => {},
    register = {
      name: "",
      email: "",
      password: "",
      companyName: "",
      code: "",
      terms: false,
    },
    setRegister = () => {},
    error = "",
    setError = () => {},
    loading = false,
    handleLogin = async () => {},
    handleRegister = async () => {},
    handleSendCode = async () => {},
    codeSent = false,
    sendingCode = false,
  } = logic;

  const variants: Variants = {
    initial: (direction: number) => ({
      rotateY: direction > 0 ? -90 : 90,
      opacity: 0,
      scale: 0.92,
    }),
    animate: {
      rotateY: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.9, ease: [0.34, 1.56, 0.64, 1] },
    },
    exit: (direction: number) => ({
      rotateY: direction < 0 ? -90 : 90,
      opacity: 0,
      scale: 0.92,
      transition: { duration: 0.7 },
    }),
  };

  const direction = mode === "login" ? 1 : -1;

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#0b1425] via-[#0f172a] to-[#1a2540] p-4 relative overflow-hidden"
      style={{ perspective: "1700px" }}
    >
      {/* Glow radial forte nas laterais */}
      <div className="absolute inset-0 pointer-events-none z-[-1]">
        <div className="absolute top-[-70%] left-[-60%] w-[180%] h-[180%] bg-gradient-radial from-amber-500/22 via-transparent to-transparent blur-3xl animate-pulse-slow glow-radial-strong" />
        <div className="absolute bottom-[-70%] right-[-60%] w-[180%] h-[180%] bg-gradient-radial from-amber-500/18 via-transparent to-transparent blur-3xl animate-pulse-slow delay-2000 glow-radial-strong" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      <div className="relative w-full max-w-5xl h-screen md:h-[720px] flex items-center justify-center z-10">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={mode}
            custom={direction}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className={`w-full h-full flex flex-col ${
              mode === "register" ? "md:flex-row-reverse" : "md:flex-row"
            } overflow-hidden rounded-3xl shadow-[0_0_100px_rgba(0,0,0,0.8),inset_0_0_80px_rgba(0,0,0,0.6)] bg-glass-gold origin-center border border-amber-500/35 glow-gold-strong backdrop-blur-3xl`}
            style={{
              backfaceVisibility: "hidden",
              transformStyle: "preserve-3d",
            }}
          >
            {/* LADO DO FORMULÁRIO - com scroll discreto */}
            <div className="relative flex-1 h-full flex flex-col bg-glass-gold backdrop-blur-3xl border-r border-amber-500/30 glow-gold-strong overflow-hidden">
              {/* Gradiente fade no topo e fundo (efeito discreto) */}
              <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black/40 to-transparent z-10 pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/40 to-transparent z-10 pointer-events-none" />

              {/* Área rolável */}
              <div 
                className="
                  flex-1 overflow-y-auto 
                  scrollbar-thin scrollbar-thumb-amber-500/30 scrollbar-track-transparent/20 
                  scrollbar-thumb-rounded-full hover:scrollbar-thumb-amber-500/50
                  scrollbar-w-1.5
                  px-5 sm:px-8 md:px-12 lg:px-16 
                  py-8 md:py-10 lg:py-12
                "
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/12 via-transparent to-transparent pointer-events-none animate-pulse-slow" />

                {mode === "login" ? (
                  <LoginForm
                    onSubmit={handleLogin}
                    loading={loading}
                    error={error}
                    email={login.email}
                    password={login.password}
                    setEmail={(v: string) => setLogin((l) => ({ ...l, email: v }))}
                    setPassword={(v: string) => setLogin((l) => ({ ...l, password: v }))}
                  />
                ) : (
                  <RegisterForm
                    onSubmit={handleRegister}
                    loading={loading}
                    error={error}
                    name={register.name}
                    email={register.email}
                    password={register.password}
                    companyName={register.companyName}
                    code={register.code}
                    codeSent={codeSent}
                    sendingCode={sendingCode}
                    onSendCode={handleSendCode}
                    terms={register.terms}
                    setName={(v: string) => setRegister((r) => ({ ...r, name: v }))}
                    setEmail={(v: string) => setRegister((r) => ({ ...r, email: v }))}
                    setPassword={(v: string) => setRegister((r) => ({ ...r, password: v }))}
                    setCompanyName={(v: string) => setRegister((r) => ({ ...r, companyName: v }))}
                    setCode={(v: string) => setRegister((r) => ({ ...r, code: v }))}
                    setTerms={(v: boolean) => setRegister((r) => ({ ...r, terms: v }))}
                  />
                )}
              </div>
            </div>

            {/* LADO DO OVERLAY - desktop */}
            <div className="hidden md:flex flex-1 h-full flex-col justify-center items-center bg-gradient-to-br from-[#1a2540] via-[#0f172a] to-[#1e293b] relative overflow-hidden border-l border-amber-500/30 glow-gold-strong">
              <div className="absolute inset-0 bg-gradient-radial from-amber-500/22 via-transparent to-transparent opacity-90 blur-xl pointer-events-none animate-pulse-slow" />

              <Overlay
                mode={mode}
                onSwitch={() => {
                  setMode(mode === "login" ? "register" : "login");
                  setError("");
                }}
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}