"use client";

import React from "react";
import {
  UserPlus,
  UserCheck,
  UserX,
  Plus,
  Edit,
  Trash2,
  LogIn,
  LogOut,
  Settings,
  CreditCard,
  Clock,
} from "lucide-react";

interface ActivityLogProps {
  logs: Array<{
    id: string;
    action: string;
    createdAt: string;
    user?: string; // opcional: quem fez a ação
    type?: "user" | "client" | "task" | "plan" | "system" | "auth"; // para ícones
  }>;
  dark?: boolean; // default true
  maxHeight?: string; // ex: "h-80" para limitar scroll
}

export const ActivityLog: React.FC<ActivityLogProps> = ({
  logs,
  dark = true,
  maxHeight = "max-h-96",
}) => {
  // Função para escolher ícone baseado na ação (case-insensitive)
  const getActionIcon = (action: string) => {
    const lower = action.toLowerCase();

    if (lower.includes("criou") || lower.includes("novo") || lower.includes("adicionou")) {
      if (lower.includes("usuário") || lower.includes("user")) return <UserPlus size={16} />;
      if (lower.includes("cliente")) return <Plus size={16} />;
      if (lower.includes("tarefa")) return <Plus size={16} />;
      return <Plus size={16} />;
    }

    if (lower.includes("atualizou") || lower.includes("editou")) return <Edit size={16} />;
    if (lower.includes("excluiu") || lower.includes("deletou")) return <Trash2 size={16} />;
    if (lower.includes("login") || lower.includes("entrou")) return <LogIn size={16} />;
    if (lower.includes("logout") || lower.includes("saiu")) return <LogOut size={16} />;
    if (lower.includes("plano") || lower.includes("upgrade") || lower.includes("pagamento")) return <CreditCard size={16} />;
    if (lower.includes("config") || lower.includes("ajuste")) return <Settings size={16} />;

    return <Clock size={16} />;
  };

  // Formatação relativa simples (ex: "há 5 min")
  const formatRelativeTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMin = Math.floor(diffMs / 60000);

    if (diffMin < 1) return "agora mesmo";
    if (diffMin < 60) return `há ${diffMin} min`;
    if (diffMin < 1440) return `há ${Math.floor(diffMin / 60)} h`;
    return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
  };

  return (
    <section
      className={`
        rounded-2xl shadow-xl overflow-hidden
        ${dark 
          ? "bg-gradient-to-br from-gray-900/90 via-gray-800/90 to-gray-900/90 backdrop-blur-md border border-gray-800/50" 
          : "bg-white border border-gray-200"}
        transition-all duration-300
      `}
      aria-label="Registro de atividades recentes"
      role="log"
    >
      <div className="px-6 py-5 border-b border-gray-800/50 flex items-center justify-between">
        <h3 className={`font-semibold text-lg tracking-tight ${dark ? "text-gray-100" : "text-gray-800"}`}>
          Atividades Recentes
        </h3>
        <span className={`text-xs px-2.5 py-1 rounded-full ${dark ? "bg-gray-800 text-gray-400" : "bg-gray-100 text-gray-600"}`}>
          {logs.length} {logs.length === 1 ? "atividade" : "atividades"}
        </span>
      </div>

      {logs.length === 0 ? (
        <div className={`flex flex-col items-center justify-center py-12 px-6 text-center ${dark ? "text-gray-500" : "text-gray-400"}`}>
          <Clock size={40} className="mb-4 opacity-50" />
          <p className="font-medium">Nenhuma atividade registrada ainda</p>
          <p className="text-sm mt-1">As ações recentes aparecerão aqui</p>
        </div>
      ) : (
        <div className={`overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-900 ${maxHeight}`}>
          <ul className="divide-y divide-gray-800/40">
            {logs.map((log) => (
              <li
                key={log.id}
                className={`
                  px-6 py-3.5 flex items-center gap-4 transition-all duration-200
                  hover:bg-gray-800/40 group
                  ${dark ? "text-gray-300" : "text-gray-700"}
                `}
              >
                {/* Ícone da ação */}
                <div className="w-9 h-9 rounded-lg bg-gray-800/50 flex items-center justify-center flex-shrink-0 group-hover:bg-gray-700/60 transition-colors">
                  {getActionIcon(log.action)}
                </div>

                {/* Conteúdo principal */}
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">
                    {log.user && <span className="text-purple-400">{log.user} </span>}
                    {log.action}
                  </p>
                  {log.type && (
                    <p className="text-xs text-gray-500 mt-0.5 capitalize">
                      {log.type === "user" ? "Usuário" : 
                       log.type === "client" ? "Cliente" : 
                       log.type === "task" ? "Tarefa" : 
                       log.type === "plan" ? "Plano" : "Sistema"}
                    </p>
                  )}
                </div>

                {/* Data/hora */}
                <div className="text-right flex-shrink-0">
                  <time
                    className={`text-xs ${dark ? "text-gray-500" : "text-gray-500"} group-hover:text-gray-300 transition-colors`}
                    dateTime={log.createdAt}
                    title={new Date(log.createdAt).toLocaleString("pt-BR", {
                      dateStyle: "full",
                      timeStyle: "short",
                    })}
                  >
                    {formatRelativeTime(log.createdAt)}
                  </time>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};