"use client";

import React from "react";
import { UserPlus, Users, PlusCircle, LucideIcon } from "lucide-react";

interface QuickActionProps {
  label: string;
  onClick?: () => void;
  icon?: React.ReactNode | LucideIcon; // aceita SVG ou componente Lucide
  variant?: "primary" | "secondary" | "accent" | "outline"; // para diferenciar visualmente
  size?: "default" | "sm" | "lg";
  tooltip?: string;
  dark?: boolean; // default true
  disabled?: boolean;
}

export const QuickAction: React.FC<QuickActionProps> = ({
  label,
  onClick,
  icon,
  variant = "primary",
  size = "default",
  tooltip,
  dark = true,
  disabled = false,
}) => {
  // Ícones default se não for passado nenhum
  const defaultIcons: Record<string, LucideIcon> = {
    "Novo Usuário": UserPlus,
    "Novo Cliente": Users,
    "Nova Tarefa": PlusCircle,
  };

  const IconComponent = typeof icon === "function"
    ? icon
    : defaultIcons[label] || PlusCircle;

  // Estilos base por variante
  const variantStyles = {
    primary: dark
      ? "bg-gradient-to-r from-purple-700 via-purple-600 to-purple-500 hover:from-purple-600 hover:to-purple-400 text-white border-purple-600/50 shadow-lg shadow-purple-900/30"
      : "bg-purple-600 hover:bg-purple-700 text-white border-purple-700",
    secondary: dark
      ? "bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500 hover:from-blue-600 hover:to-blue-400 text-white border-blue-600/50 shadow-lg shadow-blue-900/30"
      : "bg-blue-600 hover:bg-blue-700 text-white border-blue-700",
    accent: dark
      ? "bg-gradient-to-r from-pink-700 via-pink-600 to-pink-500 hover:from-pink-600 hover:to-pink-400 text-white border-pink-600/50 shadow-lg shadow-pink-900/30"
      : "bg-pink-600 hover:bg-pink-700 text-white border-pink-700",
    outline: dark
      ? "bg-transparent border border-gray-600 text-gray-300 hover:bg-gray-800/60 hover:border-gray-500"
      : "bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-100",
  };

  // Tamanhos
  const sizeStyles = {
    sm: "px-3 py-1.5 text-sm gap-1.5",
    default: "px-4 py-2 text-base gap-2",
    lg: "px-6 py-3 text-lg gap-3",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`
        group relative flex items-center justify-center
        font-medium rounded-xl transition-all duration-200
        focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950
        active:scale-[0.97]
        ${sizeStyles[size]}
        ${variantStyles[variant]}
        ${disabled ? "opacity-50 cursor-not-allowed" : "hover:scale-[1.03] hover:shadow-xl"}
        border
      `}
      aria-label={label}
      title={tooltip}
    >
      {/* Ícone */}
      {IconComponent && (
        <IconComponent
          size={size === "sm" ? 18 : size === "lg" ? 24 : 20}
          className="transition-transform duration-200 group-hover:scale-110"
          strokeWidth={2.2}
        />
      )}

      {/* Label */}
      <span className="font-semibold tracking-wide">{label}</span>

      {/* Tooltip no hover */}
      {tooltip && (
        <div
          className="
            pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2
            bg-gray-900/95 backdrop-blur-md border border-gray-700
            text-gray-200 text-xs rounded-lg px-3 py-1.5
            opacity-0 group-hover:opacity-100 transition-opacity duration-200
            whitespace-nowrap shadow-xl z-50
          "
        >
          {tooltip}
        </div>
      )}
    </button>
  );
};