"use client";

import React from "react";
import { Crown, Users, Building2, AlertTriangle } from "lucide-react";

interface PlanCardProps {
  plan: string; // ex: "Pro", "Business", "Indefinido"
  usersUsage: number;
  maxUsers: number;
  clientsUsage: number;
  maxClients: number;
  dark?: boolean; // default true
  className?: string; // para customizações externas
}

export const PlanCard: React.FC<PlanCardProps> = ({
  plan,
  usersUsage,
  maxUsers,
  clientsUsage,
  maxClients,
  dark = true,
  className = "",
}) => {
  const usersPercent = Math.min(100, Math.round((usersUsage / maxUsers) * 100));
  const clientsPercent = Math.min(100, Math.round((clientsUsage / maxClients) * 100));

  // Cores dinâmicas para barras de progresso
  const getProgressColor = (percent: number) => {
    if (percent >= 90) return "from-red-500 to-red-400";
    if (percent >= 75) return "from-orange-500 to-orange-400";
    if (percent >= 50) return "from-yellow-500 to-yellow-400";
    return "from-green-500 to-green-400";
  };

  const usersColor = getProgressColor(usersPercent);
  const clientsColor = getProgressColor(clientsPercent);

  const isNearLimit = usersPercent >= 80 || clientsPercent >= 80;
  const isOverLimit = usersPercent > 100 || clientsPercent > 100;

  return (
    <div
      className={`
        relative group overflow-hidden
        rounded-2xl p-5 shadow-xl
        bg-gradient-to-br from-yellow-500/20 via-amber-500/10 to-yellow-600/5
        border border-yellow-500/30
        backdrop-blur-sm
        transition-all duration-300 ease-out
        hover:scale-[1.03] hover:shadow-2xl hover:border-yellow-400/50
        ${dark ? "text-white" : "text-gray-900"}
        ${className}
      `}
      role="region"
      aria-label={`Plano atual: ${plan}. Usuários: ${usersUsage}/${maxUsers} (${usersPercent}%). Clientes: ${clientsUsage}/${maxClients} (${clientsPercent}%)`}
    >
      {/* Fundo sutil animado */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Cabeçalho */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-600 to-amber-500 flex items-center justify-center shadow-inner">
            <Crown size={20} className="text-white" />
          </div>
          <div>
            <h3 className="font-bold text-lg tracking-tight">
              {plan || "Indefinido"}
            </h3>
            <p className="text-xs text-yellow-200/80">Plano Atual</p>
          </div>
        </div>

        {isNearLimit && (
          <div className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-red-500/20 text-red-300 border border-red-500/30">
            <AlertTriangle size={14} />
            Atenção
          </div>
        )}
      </div>

      {/* Progresso Usuários */}
      <div className="mb-3">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <div className="flex items-center gap-1.5 text-gray-300">
            <Users size={14} />
            <span>Usuários</span>
          </div>
          <span className="font-medium">
            {usersUsage} / {maxUsers} ({usersPercent}%)
          </span>
        </div>
        <div className="h-2.5 bg-gray-800/50 rounded-full overflow-hidden border border-gray-700/30">
          <div
            className={`h-full rounded-full transition-all duration-1000 ease-out bg-gradient-to-r ${usersColor}`}
            style={{ width: `${usersPercent}%` }}
            role="progressbar"
            aria-valuenow={usersPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Progresso de usuários: ${usersPercent}%`}
          />
        </div>
      </div>

      {/* Progresso Clientes */}
      <div>
        <div className="flex items-center justify-between text-xs mb-1.5">
          <div className="flex items-center gap-1.5 text-gray-300">
            <Building2 size={14} />
            <span>Clientes</span>
          </div>
          <span className="font-medium">
            {clientsUsage} / {maxClients} ({clientsPercent}%)
          </span>
        </div>
        <div className="h-2.5 bg-gray-800/50 rounded-full overflow-hidden border border-gray-700/30">
          <div
            className={`h-full rounded-full transition-all duration-1000 ease-out bg-gradient-to-r ${clientsColor}`}
            style={{ width: `${clientsPercent}%` }}
            role="progressbar"
            aria-valuenow={clientsPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Progresso de clientes: ${clientsPercent}%`}
          />
        </div>
      </div>

      {/* Tooltip / Info extra no hover */}
      <div
        className="
          absolute bottom-full left-1/2 -translate-x-1/2 mb-3 hidden group-hover:block
          bg-gray-900/95 backdrop-blur-md border border-gray-700 rounded-lg
          text-gray-200 text-xs px-4 py-2.5 shadow-xl whitespace-nowrap z-20
          animate-fadeIn
        "
      >
        {isOverLimit
          ? "Limite excedido – atualize o plano urgente!"
          : isNearLimit
          ? "Próximo do limite – considere upgrade"
          : "Tudo dentro do limite atual"}
      </div>
    </div>
  );
};