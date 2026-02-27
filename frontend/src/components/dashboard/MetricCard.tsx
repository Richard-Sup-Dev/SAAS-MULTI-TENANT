"use client";

import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: "purple" | "blue" | "green" | "pink" | "indigo" | string; // aceita string custom ou preset
  percentage?: string; // ex: "+24%" ou "-5%"
  tooltip?: string;
  dark?: boolean; // default true
  trend?: "up" | "down" | "neutral"; // opcional para cor da seta
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  icon,
  color,
  percentage,
  tooltip,
  dark = true,
  trend,
}) => {
  // Mapeamento de cores preset (para facilitar uso)
  const colorMap: Record<string, string> = {
    purple: "from-purple-600 via-purple-500 to-purple-400",
    blue: "from-blue-600 via-blue-500 to-blue-400",
    green: "from-green-600 via-green-500 to-green-400",
    pink: "from-pink-600 via-pink-500 to-pink-400",
    indigo: "from-indigo-600 via-indigo-500 to-indigo-400",
  };

  const bgGradient = colorMap[color] || color;

  const trendIcon =
    trend === "up" ? (
      <ArrowUpRight size={14} className="text-green-400" />
    ) : trend === "down" ? (
      <ArrowDownRight size={14} className="text-red-400" />
    ) : null;

  return (
    <div
      className={`
        relative group flex flex-col justify-between
        rounded-2xl overflow-hidden
        p-6 min-w-[240px] h-40
        transition-all duration-300 ease-out
        hover:scale-[1.03] hover:shadow-2xl active:scale-[0.98]
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950
        border border-gray-700/30
        bg-gradient-to-br ${dark ? bgGradient : "from-gray-50 to-gray-100"}
        ${dark ? "text-white" : "text-gray-900"}
        shadow-lg backdrop-blur-sm
      `}
      role="region"
      aria-label={`${title}: ${value}`}
      tabIndex={0}
      title={tooltip}
    >
      {/* Fundo sutil com gradiente mais suave */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Conteúdo principal */}
      <div className="flex items-start justify-between">
        {/* Ícone com fundo circular sutil */}
        <div
          className={`
            w-14 h-14 rounded-2xl flex items-center justify-center
            bg-black/20 backdrop-blur-sm border border-white/10
            ${dark ? "" : "bg-white/80 border-gray-200"}
            shadow-inner
          `}
        >
          <div className="text-3xl opacity-90">{icon}</div>
        </div>

        {/* Valor grande */}
        <div className="text-right">
          <div className="text-4xl md:text-5xl font-extrabold tracking-tight drop-shadow-md">
            {value}
          </div>
          {percentage && (
            <div className="flex items-center justify-end gap-1 mt-1 text-sm font-medium">
              {trendIcon}
              <span
                className={`
                  ${trend === "up" ? "text-green-400" : trend === "down" ? "text-red-400" : "text-gray-400"}
                `}
              >
                {percentage}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Título + tooltip */}
      <div className="mt-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold tracking-wide drop-shadow-sm">
          {title}
        </h3>

        {tooltip && (
          <div className="relative">
            <span className="text-gray-400 hover:text-gray-200 cursor-help text-sm">?</span>
            <div
              className="
                absolute bottom-full right-0 mb-3 hidden group-hover:block
                bg-gray-900/95 backdrop-blur-md border border-gray-700
                text-gray-200 text-xs rounded-lg px-3 py-2
                shadow-xl whitespace-nowrap max-w-xs
                animate-fadeIn z-20
              "
            >
              {tooltip}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};