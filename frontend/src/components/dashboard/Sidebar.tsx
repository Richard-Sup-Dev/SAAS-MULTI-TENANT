"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  User,
  ListChecks,
  CreditCard,
  History,
  Settings,
  LogOut,
} from "lucide-react";
import { FaHome, FaUsers, FaUserShield, FaLayerGroup, FaProjectDiagram, FaChartBar, FaCogs, FaUserCircle, FaSignOutAlt, FaCrown, FaBell, FaPlug, FaLanguage, FaQuestionCircle, FaCloudUploadAlt, FaCloudDownloadAlt, FaLock, FaKey, FaBook, FaComments, FaTools, FaGlobe, FaMoneyBillWave } from 'react-icons/fa';

// Simulação de dados multi-tenant (empresa genérica)
const tenant = {
  name: 'SaaS PRO',
  plan: 'PRO',
  logo: null, // Substitua por URL se houver
  color: 'from-gray-800 to-blue-600',
};

const menu = [
  { label: 'Dashboard', icon: <FaHome />, path: '/dashboard', section: 'main' },
  { label: 'Usuários', icon: <FaUsers />, path: '/dashboard/usuarios', section: 'main' },
  { label: 'Equipes', icon: <FaLayerGroup />, path: '/dashboard/equipes', section: 'main' },
  { label: 'Projetos', icon: <FaProjectDiagram />, path: '/dashboard/projetos', section: 'main' },
  { label: 'Permissões & Papéis', icon: <FaUserShield />, path: '/dashboard/permissoes', section: 'security' },
  { label: 'Workspaces', icon: <FaGlobe />, path: '/dashboard/workspaces', section: 'main' },
  { label: 'Relatórios', icon: <FaChartBar />, path: '/dashboard/relatorios', section: 'analytics' },
  { label: 'Notificações', icon: <FaBell />, path: '/dashboard/notificacoes', section: 'engagement' },
  { label: 'Logs & Auditoria', icon: <FaBook />, path: '/dashboard/logs', section: 'security' },
  { label: 'Integrações', icon: <FaPlug />, path: '/dashboard/integracoes', section: 'integrations' },
  { label: 'Webhooks', icon: <FaCloudUploadAlt />, path: '/dashboard/webhooks', section: 'integrations' },
  { label: 'Exportar Dados', icon: <FaCloudDownloadAlt />, path: '/dashboard/exportar', section: 'data' },
  { label: 'Importar Dados', icon: <FaCloudUploadAlt />, path: '/dashboard/importar', section: 'data' },
  { label: 'Planos & Assinatura', icon: <FaMoneyBillWave />, path: '/dashboard/planos', section: 'billing' },
  { label: 'Configurações', icon: <FaCogs />, path: '/dashboard/configuracoes', section: 'settings' },
  { label: 'Branding', icon: <FaTools />, path: '/dashboard/branding', section: 'settings' },
  { label: 'Multi-idioma', icon: <FaLanguage />, path: '/dashboard/idiomas', section: 'settings' },
  { label: 'Onboarding', icon: <FaQuestionCircle />, path: '/dashboard/onboarding', section: 'support' },
  { label: 'Central de Ajuda', icon: <FaQuestionCircle />, path: '/dashboard/ajuda', section: 'support' },
  { label: 'Feedback', icon: <FaComments />, path: '/dashboard/feedback', section: 'engagement' },
  { label: 'Segurança', icon: <FaLock />, path: '/dashboard/seguranca', section: 'security' },
  { label: '2FA & SSO', icon: <FaKey />, path: '/dashboard/autenticacao', section: 'security' },
  { label: 'Administração', icon: <FaCrown />, path: '/dashboard/admin', section: 'admin' },
  { label: 'API & Docs', icon: <FaBook />, path: '/dashboard/api', section: 'dev' },
  { label: 'Meu Perfil', icon: <FaUserCircle />, path: '/dashboard/perfil', section: 'account' },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const sections = [
    { key: 'main', label: 'GERAL' },
    { key: 'analytics', label: 'ANÁLISE' },
    { key: 'engagement', label: 'ENGAJAMENTO' },
    { key: 'integrations', label: 'INTEGRAÇÕES' },
    { key: 'data', label: 'DADOS' },
    { key: 'billing', label: 'ASSINATURA' },
    { key: 'settings', label: 'CONFIGURAÇÕES' },
    { key: 'security', label: 'SEGURANÇA' },
    { key: 'support', label: 'SUPORTE' },
    { key: 'dev', label: 'DESENVOLVEDOR' },
    { key: 'admin', label: 'ADMINISTRAÇÃO' },
  ];

  return (
    <>
      {/* Mobile Hamburger */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-gray-900 text-white shadow-lg"
        onClick={() => setOpen(true)}
        aria-label="Abrir menu"
      >
        <FaHome size={22} />
      </button>
      {/* Overlay Mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-40"
          onClick={() => setOpen(false)}
        />
      )}
      {/* Sidebar */}
      <aside
        className={`
          fixed z-50 top-0 left-0 h-screen w-64 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 border-r border-gray-900 shadow-xl p-0 flex flex-col
          transition-transform duration-300
          ${open ? 'translate-x-0' : '-translate-x-full'}
          md:static md:translate-x-0 md:flex
        `}
      >
        {/* Cabeçalho fixo */}
        <div className={`flex items-center gap-3 px-6 py-6 bg-gradient-to-r ${tenant.color} shadow-lg shrink-0`}>
          {tenant.logo ? (
            <img src={tenant.logo} alt="Logo" className="w-10 h-10 rounded-lg object-cover bg-white/10" />
          ) : (
            <span className="rounded-lg w-10 h-10 bg-white/10 flex items-center justify-center text-2xl font-bold text-white">{tenant.name[0]}</span>
          )}
          <div className="flex flex-col">
            <span className="font-extrabold text-lg tracking-tight text-white leading-tight">{tenant.name}</span>
            <span className="text-xs text-white/80 font-semibold flex items-center gap-1">
              <FaCrown className="text-yellow-300 mr-1" size={13} /> Plano {tenant.plan}
            </span>
          </div>
        </div>
        {/* Menu por seção com scroll independente, entre header e footer */}
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
          <nav className="flex-1 flex flex-col gap-2 px-2 mt-2 overflow-y-auto min-h-0 pr-1">
            {sections.map(section => {
              const items = menu.filter(item => item.section === section.key);
              if (!items.length) return null;
              return (
                <div key={section.key}>
                  <div className="px-3 pt-4 pb-1 text-xs text-gray-500 font-bold tracking-widest uppercase">
                    {section.label}
                  </div>
                  {items.map(item => {
                    // Dashboard só ativo se pathname === '/dashboard', demais por startsWith
                    let isActive = false;
                    if (item.path === '/dashboard') {
                      isActive = pathname === '/dashboard';
                    } else {
                      isActive = pathname && pathname.startsWith(item.path);
                    }
                    return (
                      <Link
                        key={item.label}
                        href={item.path}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-base transition-all duration-200
                          ${isActive ? 'bg-gradient-to-r from-blue-700 to-blue-500 text-white shadow-lg' : 'text-gray-200 hover:bg-gray-800/60 hover:text-blue-300'}
                        `}
                        onClick={() => setOpen(false)}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        <span className="text-lg">{item.icon}</span>
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              );
            })}
          </nav>
        </div>
        {/* Rodapé fixo: Usuário logado */}
        <div className="sticky bottom-0 left-0 w-full px-4 py-6 bg-gradient-to-r from-gray-950 to-gray-900 border-t border-gray-900 flex items-center gap-3 z-10 shrink-0">
          <span className="rounded-full w-9 h-9 bg-blue-600 flex items-center justify-center text-lg font-bold text-white">A</span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">Admin</p>
            <p className="text-xs text-green-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Online
            </p>
          </div>
          <FaSignOutAlt className="text-gray-500 hover:text-red-400 transition cursor-pointer" size={18} />
        </div>
      </aside>
    </>
  );
}