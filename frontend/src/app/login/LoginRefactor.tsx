"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Lock, Eye, EyeOff, Loader2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const loginSchema = z.object({
  email: z.string().email("E-mail inválido"),
  password: z.string().min(6, "Senha obrigatória"),
});
type LoginForm = z.infer<typeof loginSchema>;

export default function LoginRefactor() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [genericError, setGenericError] = useState<string | null>(null);

  const onSubmit = async (data: LoginForm) => {
    setGenericError(null);
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsLoading(false);
    setGenericError("Credenciais inválidas. Tente novamente.");
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-50">
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full max-w-md mx-auto rounded-2xl border border-gray-200 bg-white/80 backdrop-blur-md shadow-xl px-8 py-12 space-y-8"
        aria-modal="true"
        role="dialog"
      >
        <div className="text-center space-y-2">
          <h1 className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent tracking-tight select-none">
            Orion Suite
          </h1>
          <p className="text-base text-gray-500 font-medium select-none">
            Gestão inteligente, resultados brilhantes
          </p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} autoComplete="on" className="space-y-5">
          <div>
            <div className={`flex items-center gap-3 rounded-lg border px-4 py-3 bg-gray-100 border-gray-200 focus-within:border-purple-400 transition-all duration-300 ${errors.email ? "border-red-400" : ""}`}>
              <Mail className={`w-5 h-5 flex-shrink-0 ${errors.email ? "text-red-400" : "text-purple-400"}`} />
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="E-mail"
                {...register("email")}
                className="flex-1 bg-transparent outline-none border-none text-gray-700 placeholder-gray-400 text-base"
                disabled={isLoading}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
            </div>
            {errors.email && (
              <span id="email-error" className="block mt-1 ml-1 text-xs text-red-400" role="alert">{errors.email.message}</span>
            )}
          </div>
          <div>
            <div className={`flex items-center gap-3 rounded-lg border px-4 py-3 bg-gray-100 border-gray-200 focus-within:border-purple-400 transition-all duration-300 ${errors.password ? "border-red-400" : ""}`}>
              <Lock className={`w-5 h-5 flex-shrink-0 ${errors.password ? "text-red-400" : "text-purple-400"}`} />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Senha"
                {...register("password")}
                className="flex-1 bg-transparent outline-none border-none text-gray-700 placeholder-gray-400 text-base"
                disabled={isLoading}
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? "password-error" : undefined}
              />
              <button
                type="button"
                tabIndex={0}
                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                onClick={() => setShowPassword((v) => !v)}
                className="text-gray-400 hover:text-purple-500 transition-colors duration-300 outline-none"
                disabled={isLoading}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {errors.password && (
              <span id="password-error" className="block mt-1 ml-1 text-xs text-red-400" role="alert">{errors.password.message}</span>
            )}
          </div>
          <div className="flex justify-end">
            <button type="button" tabIndex={0} className="text-xs font-medium text-purple-400 hover:underline transition-all duration-300" disabled={isLoading}>Esqueci minha senha?</button>
          </div>
          {genericError && (
            <div className="w-full rounded bg-red-100 border border-red-200 text-red-600 px-4 py-2 text-xs text-center mb-2" role="alert">{genericError}</div>
          )}
          <button type="submit" disabled={isLoading || isSubmitting} className="w-full py-3 rounded-lg font-semibold text-base bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md transition-all duration-300 hover:scale-105 active:scale-98 flex items-center justify-center gap-3" aria-busy={isLoading || isSubmitting}>
            {isLoading || isSubmitting ? (<><Loader2 className="w-5 h-5 animate-spin" />Entrando...</>) : (<>Entrar <ArrowRight className="w-5 h-5" /></>)}
          </button>
        </form>
        <div className="flex items-center gap-4 my-4">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
          <span className="text-xs text-gray-400">ou</span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent via-gray-200 to-transparent" />
        </div>
        <div className="flex gap-3">
          <button type="button" className="flex items-center gap-3 w-full justify-center rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 transition-all duration-300 shadow-sm py-2 px-4 text-gray-700 font-medium" disabled={isLoading}>
            <span className="inline-block w-5 h-5">
              <svg width="20" height="20" viewBox="0 0 48 48" fill="none"><g clipPath="url(#a)"><path d="M47.5 24.5c0-1.7-.2-3.4-.5-5H24v9.5h13.2c-.6 3-2.5 5.5-5.2 7.2v6h8.4c4.9-4.5 7.7-11.2 7.7-17.7z" fill="#4285F4"/><path d="M24 48c6.5 0 12-2.1 16-5.7l-8.4-6c-2.3 1.5-5.2 2.4-7.6 2.4-5.8 0-10.7-3.9-12.5-9.2h-8.6v5.7C7.9 43.7 15.4 48 24 48z" fill="#34A853"/><path d="M11.5 29.5c-.5-1.5-.8-3-.8-4.5s.3-3.1.8-4.5v-5.7h-8.6C1.1 18.7 0 21.2 0 24s1.1 5.3 2.9 7.7l8.6-5.7z" fill="#FBBC05"/><path d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C36 2.1 30.5 0 24 0 15.4 0 7.9 4.3 2.9 10.3l8.6 5.7c1.8-5.3 6.7-9.2 12.5-9.2z" fill="#EA4335"/></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h48v48H0z"/></clipPath></defs></svg>
            </span>
            Google
          </button>
          <button type="button" className="flex items-center gap-3 w-full justify-center rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 transition-all duration-300 shadow-sm py-2 px-4 text-gray-700 font-medium" disabled={isLoading}>
            <span className="inline-block w-5 h-5">
              <svg width="20" height="20" viewBox="0 0 48 48" fill="none"><rect width="21" height="21" x="2" y="2" fill="#F35325"/><rect width="21" height="21" x="25" y="2" fill="#81BC06"/><rect width="21" height="21" x="2" y="25" fill="#05A6F0"/><rect width="21" height="21" x="25" y="25" fill="#FFBA08"/></svg>
            </span>
            Microsoft
          </button>
        </div>
        <div className="pt-4 text-center">
          <span className="text-xs text-gray-400">Não tem conta? <button type="button" className="text-purple-400 hover:underline font-semibold">Cadastre-se</button></span>
        </div>
      </motion.div>
    </div>
  );
}
