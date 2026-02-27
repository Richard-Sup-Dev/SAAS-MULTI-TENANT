// components/dashboard/MainMenu.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/empresas", label: "Empresas" },
  { href: "/usuarios", label: "Usuários" },
  { href: "/clientes", label: "Clientes" },
  { href: "/tarefas", label: "Tarefas" },
  { href: "/planos", label: "Planos" },
  { href: "/logs", label: "Logs" },
  { href: "/webhooks", label: "Webhooks" },
  { href: "/reports", label: "Relatórios" },
  { href: "/audit", label: "Auditoria" },
  { href: "/analytics", label: "Analytics" },
  { href: "/notifications", label: "Notificações" },
  { href: "/export", label: "Exportação" },
];

export default function MainMenu() {
  const pathname = usePathname() || "";

  return (
    <nav 
      className="
        bg-gradient-to-r from-gray-950/80 via-gray-900/80 to-gray-800/80 
        border-b border-gray-800/60 backdrop-blur-md 
        sticky top-0 z-30 w-full
      "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Links horizontais */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-hide">
            {links.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(link.href + "/");

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`
                    flex-shrink-0 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200
                    ${isActive 
                      ? "bg-purple-600/30 text-purple-300 border border-purple-500/30" 
                      : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                    }
                  `}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Espaço opcional à direita, ex: botão de ajuda ou filtro */}
          <div className="hidden md:flex items-center gap-3">
            {/* Exemplo: botão de ajuda ou algo futuro */}
            {/* <button className="text-gray-400 hover:text-white text-sm">Ajuda</button> */}
          </div>
        </div>
      </div>
    </nav>
  );
}