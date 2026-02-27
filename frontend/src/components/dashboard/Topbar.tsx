"use client";
import React, { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  Menu,
  Search,
  Bell,
  User,
  Settings,
  LogOut,
  Plus,
  ChevronDown,
  Users,
  ListChecks,
  Sun,
  Moon,
} from "lucide-react";
import { FaBell, FaSearch, FaUserCircle, FaSignOutAlt, FaCog, FaBuilding, FaUsers, FaLayerGroup, FaProjectDiagram, FaGlobe, FaChartBar, FaCogs, FaBook, FaPlug, FaCloudUploadAlt, FaCloudDownloadAlt, FaMoneyBillWave, FaCrown, FaQuestionCircle, FaComments, FaLock, FaKey } from 'react-icons/fa';
import Link from "next/link";

interface TopbarProps {
  onMenuClick?: () => void;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  theme?: "dark" | "light";
  onThemeToggle?: () => void;
}

const Topbar: React.FC<TopbarProps> = ({
  onMenuClick,
  searchValue = "",
  onSearchChange,
  theme = "dark",
  onThemeToggle,
}) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [newMenuOpen, setNewMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Bem-vindo ao SaaS PRO!', type: 'info', date: '2026-02-05T14:00:00', read: false, href: '/dashboard' },
    { id: 2, text: 'Seu plano está ativo.', type: 'success', date: '2026-02-05T14:01:00', read: false, href: '/painel/planos' },
    { id: 3, text: 'Nova tarefa atribuída a você.', type: 'task', date: '2026-02-05T14:10:00', read: false, href: '/painel/tarefas' },
  ]);
  const [ariaLiveMsg, setAriaLiveMsg] = useState("");
  const profileRef = useRef(null);
  const notifRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (profileRef.current && !(profileRef.current as any).contains(e.target)) setProfileOpen(false);
      if (notifRef.current && !(notifRef.current as any).contains(e.target)) setNotifOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  function groupByDate(notifs) {
    const groups = {};
    for (const n of notifs) {
      const d = new Date(n.date);
      const today = new Date();
      let label = d.toLocaleDateString();
      if (d.toDateString() === today.toDateString()) label = 'Hoje';
      else if (d.toDateString() === new Date(today.setDate(today.getDate()-1)).toDateString()) label = 'Ontem';
      if (!groups[label]) groups[label] = [];
      groups[label].push(n);
    }
    return groups;
  }
  const grouped = groupByDate(notifications);

  function markAsRead(id) {
    setNotifications(ns => ns.map(n => n.id === id ? { ...n, read: true } : n));
  }
  function handleNotifClick(n) {
    markAsRead(n.id);
    if (n.href) router.push(n.href);
  }
  function handleRemove(id) {
    setNotifications(ns => ns.filter(n => n.id !== id));
  }
  function handleClearAll() {
    setNotifications([]);
  }

  useEffect(() => {
    if (notifications.length > 0) {
      const last = notifications[notifications.length-1];
      setAriaLiveMsg(`Nova notificação: ${last.text}`);
      setTimeout(() => setAriaLiveMsg(""), 2000);
    }
  }, [notifications]);

  const newMenuItems = [
    {
      label: 'Novo Usuário',
      icon: <User size={18} className="text-purple-400" />,
      onClick: () => router.push('/painel/usuarios/novo'),
      desc: 'Cadastrar um novo usuário no sistema.'
    },
    {
      label: 'Novo Cliente',
      icon: <Users size={18} className="text-purple-400" />,
      onClick: () => router.push('/painel/clientes/novo'),
      desc: 'Adicionar um novo cliente.'
    },
    {
      label: 'Nova Tarefa',
      icon: <ListChecks size={18} className="text-purple-400" />,
      onClick: () => router.push('/painel/tarefas/nova'),
      desc: 'Criar uma nova tarefa.'
    },
  ];
  const [newMenuIndex, setNewMenuIndex] = useState(-1);

  const pathname = usePathname();
  // Mapeamento de path para título amigável
  const pageTitles = [
    { path: '/dashboard', title: 'Dashboard', icon: <FaCrown className="text-yellow-300" /> },
    { path: '/dashboard/usuarios', title: 'Usuários', icon: <FaUsers className="text-blue-400" /> },
    { path: '/dashboard/equipes', title: 'Equipes', icon: <FaLayerGroup className="text-green-400" /> },
    { path: '/dashboard/projetos', title: 'Projetos', icon: <FaProjectDiagram className="text-pink-400" /> },
    { path: '/dashboard/workspaces', title: 'Workspaces', icon: <FaGlobe className="text-indigo-400" /> },
    { path: '/dashboard/relatorios', title: 'Relatórios', icon: <FaChartBar className="text-orange-400" /> },
    { path: '/dashboard/notificacoes', title: 'Notificações', icon: <FaBell className="text-purple-400" /> },
    { path: '/dashboard/logs', title: 'Logs & Auditoria', icon: <FaBook className="text-gray-400" /> },
    { path: '/dashboard/integracoes', title: 'Integrações', icon: <FaPlug className="text-teal-400" /> },
    { path: '/dashboard/webhooks', title: 'Webhooks', icon: <FaCloudUploadAlt className="text-blue-300" /> },
    { path: '/dashboard/exportar', title: 'Exportar Dados', icon: <FaCloudDownloadAlt className="text-green-300" /> },
    { path: '/dashboard/importar', title: 'Importar Dados', icon: <FaCloudUploadAlt className="text-green-300" /> },
    { path: '/dashboard/planos', title: 'Planos & Assinatura', icon: <FaMoneyBillWave className="text-green-400" /> },
    { path: '/dashboard/configuracoes', title: 'Configurações', icon: <FaCogs className="text-gray-300" /> },
    { path: '/dashboard/branding', title: 'Branding', icon: <FaCrown className="text-yellow-400" /> },
    { path: '/dashboard/idiomas', title: 'Multi-idioma', icon: <FaGlobe className="text-indigo-400" /> },
    { path: '/dashboard/onboarding', title: 'Onboarding', icon: <FaQuestionCircle className="text-blue-300" /> },
    { path: '/dashboard/ajuda', title: 'Central de Ajuda', icon: <FaQuestionCircle className="text-blue-300" /> },
    { path: '/dashboard/feedback', title: 'Feedback', icon: <FaComments className="text-pink-400" /> },
    { path: '/dashboard/seguranca', title: 'Segurança', icon: <FaLock className="text-red-400" /> },
    { path: '/dashboard/autenticacao', title: '2FA & SSO', icon: <FaKey className="text-yellow-400" /> },
    { path: '/dashboard/admin', title: 'Administração', icon: <FaCrown className="text-yellow-400" /> },
    { path: '/dashboard/api', title: 'API & Docs', icon: <FaBook className="text-gray-400" /> },
    { path: '/dashboard/perfil', title: 'Meu Perfil', icon: <FaUserCircle className="text-purple-400" /> },
  ];
  let currentTitle = 'Dashboard';
  let currentIcon = null;
  if (pathname) {
    // Pega o path mais longo que é prefixo do pathname
    const found = pageTitles
      .filter(p => pathname === p.path || pathname.startsWith(p.path + '/'))
      .sort((a, b) => b.path.length - a.path.length)[0];
    if (found) {
      currentTitle = found.title;
      currentIcon = found.icon;
    }
  }

  return (
    <header
      className={`
        sticky top-0 z-40 w-full h-16
        ${theme === "dark" 
          ? "bg-gradient-to-r from-gray-950/95 via-gray-900/95 to-gray-800/95 text-gray-100" 
          : "bg-white/95 text-gray-900"}
        backdrop-blur-xl border-b border-gray-800/50 shadow-xl
        flex items-center justify-between px-4 sm:px-6 lg:px-8
      `}
    >
      {/* Esquerda: Hamburguer + Título */}
      <div className="flex items-center gap-4 lg:gap-6">
        <button
          className="lg:hidden p-2 rounded-lg text-gray-400 hover:bg-gray-800/60 transition"
          onClick={onMenuClick}
          aria-label="Abrir menu lateral"
        >
          <Menu size={24} />
        </button>

        <div className="flex items-center gap-2">
          <span className="font-bold text-lg lg:text-xl text-white tracking-tight">
            SaaS PRO
          </span>
          <span className="hidden sm:flex items-center gap-1 px-3 py-1 rounded-lg bg-gradient-to-r from-purple-900/60 to-blue-900/60 shadow text-base font-semibold text-blue-200 animate-fade-in border border-blue-800 ml-1 min-h-[2.2rem]">
            {currentIcon}
            <span className="font-bold drop-shadow-sm tracking-tight transition-colors duration-300">{currentTitle}</span>
          </span>
        </div>
      </div>

      {/* Centro: Busca (maior em desktop) */}
      <div className="hidden md:block flex-1 max-w-xl mx-6 lg:mx-10">
        <div className="relative">
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Buscar clientes, usuários, tarefas..."
            className={`
              w-full bg-gray-900/60 border border-gray-700 rounded-xl 
              pl-10 pr-12 py-2.5 text-sm text-gray-200 placeholder-gray-500 
              focus:outline-none focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/30 
              transition-all duration-200
            `}
          />
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <kbd className="absolute right-3.5 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-1 text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded border border-gray-700">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Direita: Ações + Notificações + Tema + Perfil */}
      <div className="flex items-center gap-3 sm:gap-5">
        {/* Botão Novo com dropdown */}
        <div className="relative">
          <button
            className="
              flex items-center gap-2 px-4 py-2 rounded-xl 
              bg-gradient-to-r from-purple-700 via-purple-600 to-purple-500 
              text-white font-medium text-sm shadow-lg shadow-purple-500/30 
              hover:from-purple-600 hover:to-purple-400 hover:shadow-purple-500/50 hover:scale-[1.02]
              transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-400/50
            "
            onClick={() => setNewMenuOpen(!newMenuOpen)}
          >
            <Plus size={18} />
            Novo
            <ChevronDown size={16} className="opacity-80" />
          </button>

          {newMenuOpen && (
            <div
              className="absolute right-0 mt-3 w-60 bg-gray-950 border border-gray-800 rounded-xl shadow-2xl py-2 z-50 animate-fade-in"
              role="menu"
              aria-label="Ações rápidas"
              tabIndex={-1}
              onKeyDown={e => {
                if (e.key === 'ArrowDown') setNewMenuIndex(i => (i + 1) % newMenuItems.length);
                if (e.key === 'ArrowUp') setNewMenuIndex(i => (i - 1 + newMenuItems.length) % newMenuItems.length);
                if (e.key === 'Escape') setNewMenuOpen(false);
                if (e.key === 'Enter' && newMenuIndex >= 0) newMenuItems[newMenuIndex].onClick();
              }}
            >
              {newMenuItems.map((item, idx) => (
                <button
                  key={item.label}
                  className={`w-full text-left px-5 py-3 flex items-center gap-3 text-gray-200 group transition-all duration-150
                    hover:bg-purple-900/20 focus:bg-purple-900/30 focus:outline-none
                    ${newMenuIndex === idx ? 'bg-purple-900/30 scale-[1.03] shadow-lg' : ''}
                  `}
                  onClick={item.onClick}
                  tabIndex={0}
                  aria-label={item.label}
                  onMouseEnter={() => setNewMenuIndex(idx)}
                  onFocus={() => setNewMenuIndex(idx)}
                  onBlur={() => setNewMenuIndex(-1)}
                  title={item.desc}
                >
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                  <span className="ml-auto text-xs text-gray-500 hidden md:inline-block group-hover:inline-block">{item.desc}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notificações */}
        <div className="relative" ref={notifRef}>
          <button
            className="relative p-2 rounded-full hover:bg-gray-800 transition"
            onClick={() => setNotifOpen((v) => !v)}
            aria-label="Notificações"
            aria-haspopup="true"
            aria-expanded={notifOpen}
          >
            <FaBell className="text-gray-400 text-lg" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[1.2em] h-5 px-1 bg-red-500 text-xs text-white rounded-full flex items-center justify-center font-bold animate-pulse border-2 border-gray-900">{unreadCount}</span>
            )}
          </button>
          <span className="sr-only" aria-live="polite">{ariaLiveMsg}</span>
          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-gray-900 border border-gray-800 rounded-xl shadow-xl p-4 z-50 animate-fade-in">
              <div className="flex items-center justify-between mb-2">
                <div className="font-bold text-gray-200">Notificações</div>
                <div className="flex gap-2">
                  <Link href="/painel/notificacoes" className="text-xs px-2 py-1 rounded bg-gray-800 text-gray-400 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400">Configurar</Link>
                  <button
                    className="text-xs px-2 py-1 rounded bg-gray-800 text-gray-400 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400 disabled:opacity-50"
                    onClick={handleClearAll}
                    disabled={notifications.length === 0}
                    aria-disabled={notifications.length === 0}
                  >
                    Limpar todas
                  </button>
                </div>
              </div>
              {notifications.length === 0 ? (
                <div className="text-gray-500 text-sm italic py-6 text-center">Nenhuma notificação.</div>
              ) : (
                <div className="max-h-56 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-gray-900 space-y-4">
                  {Object.entries(grouped).map(([date, notifs]) => (
                    <div key={date}>
                      <div className="text-xs text-gray-500 font-bold mb-1 mt-2">{date}</div>
                      <ul className="space-y-1">
                        {notifs.map((n) => (
                          <li
                            key={n.id}
                            className={`flex items-start gap-2 rounded-lg px-3 py-2 transition-all duration-150 cursor-pointer group relative
                              ${!n.read ? 'bg-gray-800/60 border-l-4 border-purple-500 shadow' : 'hover:bg-gray-800/40'}
                              focus:bg-gray-800/80 outline-none animate-fade-in`}
                            tabIndex={0}
                            onClick={() => handleNotifClick(n)}
                            onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && handleNotifClick(n)}
                            aria-label={n.text}
                          >
                            {/* Ícone por tipo */}
                            {n.type === 'info' && <span className="mt-0.5 text-blue-400"><FaBell /></span>}
                            {n.type === 'success' && <span className="mt-0.5 text-green-400"><FaBell /></span>}
                            {n.type === 'task' && <span className="mt-0.5 text-purple-400"><FaBell /></span>}
                            <span className="flex-1">
                              {n.text}
                              <span className="block text-xs text-gray-500 mt-0.5">{new Date(n.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </span>
                            {/* Marcar como lida */}
                            {!n.read && (
                              <button
                                className="ml-2 text-xs text-purple-400 hover:text-purple-200 focus:outline-none"
                                title="Marcar como lida"
                                tabIndex={0}
                                onClick={e => { e.stopPropagation(); markAsRead(n.id); }}
                              >
                                Marcar como lida
                              </button>
                            )}
                            {/* Remover notificação */}
                            <button
                              className="ml-2 text-xs text-gray-500 hover:text-red-400 focus:outline-none"
                              title="Remover"
                              tabIndex={0}
                              onClick={e => { e.stopPropagation(); handleRemove(n.id); }}
                            >
                              ×
                            </button>
                            {/* Destaque visual para não lidas */}
                            {!n.read && <span className="absolute left-1 top-1 w-2 h-2 bg-purple-400 rounded-full animate-pulse" />}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Toggle Tema */}
        <button
          className="p-2.5 text-gray-400 hover:text-purple-400 rounded-full hover:bg-gray-800/60 transition"
          onClick={onThemeToggle}
          aria-label="Alternar tema"
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Perfil */}
        <div className="relative" ref={profileRef}>
          <button
            className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-gray-800 transition"
            onClick={() => setProfileOpen((v) => !v)}
            aria-label="Perfil"
          >
            <FaUserCircle className="text-2xl text-purple-400" />
            <span className="text-gray-200 font-medium">Admin</span>
            <ChevronDown size={18} className="text-gray-400" />
          </button>
          {profileOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-0 z-50 animate-fade-in overflow-hidden">
              <div className="flex flex-col items-center gap-2 px-6 py-5 border-b border-gray-800 bg-gradient-to-r from-gray-950 via-gray-900 to-gray-950">
                <FaUserCircle className="text-4xl text-purple-400 mb-1" />
                <div className="font-bold text-gray-100 text-base">Richard Admin</div>
                <div className="text-xs text-gray-400">richard@email.com</div>
              </div>
              <ul className="text-sm text-gray-300 divide-y divide-gray-800">
                <li>
                  <button className="w-full flex items-center gap-3 px-6 py-4 hover:bg-gray-800/60 transition text-left font-medium" onClick={() => router.push('/painel')}>
                    <FaCog className="text-lg text-purple-400" />
                    Painel de Configurações
                  </button>
                </li>
                <li>
                  <button className="w-full flex items-center gap-3 px-6 py-4 hover:bg-gray-800/60 transition text-left font-medium" onClick={() => {/* logout */}}>
                    <FaSignOutAlt className="text-lg text-red-400" />
                    Sair
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;