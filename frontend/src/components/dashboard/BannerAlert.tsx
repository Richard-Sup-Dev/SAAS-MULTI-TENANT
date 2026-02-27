"use client";

import React, { useEffect } from "react";
import {
  Info,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  X,
} from "lucide-react";

interface BannerAlertProps {
  message: string;
  type?: "info" | "warning" | "success" | "danger";
  onClose?: () => void;
  autoCloseMs?: number; // tempo em ms para auto-fechar (0 = desativado)
  fixed?: boolean; // se true, fica fixed no topo
  className?: string; // para customizações extras
}

export const BannerAlert: React.FC<BannerAlertProps> = ({
  message,
  type = "info",
  onClose,
  autoCloseMs = 0,
  fixed = true,
  className = "",
}) => {
  // Auto-fechar se definido
  useEffect(() => {
    if (autoCloseMs > 0 && onClose) {
      const timer = setTimeout(onClose, autoCloseMs);
      return () => clearTimeout(timer);
    }
  }, [autoCloseMs, onClose]);

  // Ícone por tipo
  const getIcon = () => {
    switch (type) {
      case "success":
        return <CheckCircle2 size={20} className="text-green-400" />;
      case "warning":
        return <AlertTriangle size={20} className="text-amber-400" />;
      case "danger":
        return <XCircle size={20} className="text-red-400" />;
      case "info":
      default:
        return <Info size={20} className="text-blue-400" />;
    }
  };

  // Estilos por tipo (dark mode friendly)
  const typeStyles = {
    info: "bg-gradient-to-r from-blue-900/40 to-indigo-900/30 border-blue-700/50 text-blue-200",
    warning: "bg-gradient-to-r from-amber-900/40 to-yellow-900/30 border-amber-700/50 text-amber-200",
    success: "bg-gradient-to-r from-emerald-900/40 to-green-900/30 border-green-700/50 text-green-200",
    danger: "bg-gradient-to-r from-red-900/50 to-rose-900/40 border-red-700/50 text-red-200 font-medium",
  };

  const positionClass = fixed
    ? "fixed top-0 left-0 right-0 z-50 animate-slide-down"
    : "relative animate-fade-in";

  return (
    <div
      className={`
        flex items-center justify-between gap-4
        px-5 py-3.5 border-b backdrop-blur-md
        shadow-lg transition-all duration-300
        ${typeStyles[type]}
        ${positionClass}
        ${className}
      `}
      role="alert"
      aria-live="polite"
    >
      {/* Ícone + Mensagem */}
      <div className="flex items-center gap-3 flex-1">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-black/20 flex items-center justify-center">
          {getIcon()}
        </div>
        <p className="text-sm md:text-base font-medium tracking-wide">
          {message}
        </p>
      </div>

      {/* Botão fechar */}
      {onClose && (
        <button
          onClick={onClose}
          className="
            flex-shrink-0 p-2 rounded-full 
            hover:bg-black/30 focus:bg-black/30 
            focus:outline-none focus:ring-2 focus:ring-white/30 
            transition-all duration-200
          "
          aria-label="Fechar alerta"
          title="Fechar (Esc ou clique)"
        >
          <X size={20} className="text-current opacity-80 hover:opacity-100" />
        </button>
      )}
    </div>
  );
};