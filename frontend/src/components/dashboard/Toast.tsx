"use client";

import React, { useEffect } from "react";
import {
  CheckCircle2,
  AlertCircle,
  Info,
  X,
  AlertTriangle,
} from "lucide-react";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info" | "warning";
  onClose: () => void;
  duration?: number; // em milissegundos (default 5000)
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type = "info",
  onClose,
  duration = 5000,
  position = "top-right",
}) => {
  // Auto-fechar
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  // Ícone por tipo
  const getIcon = () => {
    switch (type) {
      case "success":
        return <CheckCircle2 size={20} className="text-green-300" />;
      case "error":
        return <AlertCircle size={20} className="text-red-300" />;
      case "warning":
        return <AlertTriangle size={20} className="text-amber-300" />;
      case "info":
      default:
        return <Info size={20} className="text-blue-300" />;
    }
  };

  // Cores e estilos por tipo
  const toastStyles = {
    success: "bg-gradient-to-r from-green-600 to-emerald-600 border-green-500/50 shadow-green-900/30",
    error: "bg-gradient-to-r from-red-600 to-rose-600 border-red-500/50 shadow-red-900/30",
    warning: "bg-gradient-to-r from-amber-600 to-yellow-600 border-amber-500/50 shadow-amber-900/30",
    info: "bg-gradient-to-r from-blue-600 to-indigo-600 border-blue-500/50 shadow-blue-900/30",
  };

  // Posicionamento
  const positionClasses = {
    "top-right": "top-6 right-6",
    "top-left": "top-6 left-6",
    "bottom-right": "bottom-6 right-6",
    "bottom-left": "bottom-6 left-6",
  };

  return (
    <div
      className={`
        fixed z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl
        text-white font-medium text-sm shadow-2xl border
        animate-in fade-in slide-in-from-top-5 duration-300
        ${toastStyles[type]}
        ${positionClasses[position]}
      `}
      role="alert"
      aria-live="assertive"
    >
      {/* Ícone */}
      <div className="flex-shrink-0">{getIcon()}</div>

      {/* Mensagem */}
      <span className="flex-1 pr-2">{message}</span>

      {/* Botão fechar */}
      <button
        onClick={onClose}
        className="
          flex-shrink-0 p-1 rounded-full 
          hover:bg-white/20 focus:bg-white/20 focus:outline-none 
          focus:ring-2 focus:ring-white/30 transition-all
        "
        aria-label="Fechar notificação"
      >
        <X size={18} />
      </button>
    </div>
  );
};