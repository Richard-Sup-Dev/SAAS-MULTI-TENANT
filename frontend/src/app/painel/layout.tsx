'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { FaBuilding, FaUserCircle, FaCog, FaArrowLeft, FaLock, FaBell, FaPalette, FaUsers, FaMoneyBillWave, FaPlug, FaBook, FaQuestionCircle, FaSearch, FaCircle, FaCamera } from 'react-icons/fa';
import Topbar from '../../components/dashboard/Topbar';

const user = {
  name: 'Richard Admin',
  email: 'richard@email.com',
  avatar: null, // Substitua por URL se houver
  status: 'online',
  lastLogin: '05/02/2026 14:22',
  plan: 'PRO',
};

const painelSections = [
  {
    label: 'Conta',
    tabs: [
      { label: 'Perfil', href: '/painel/perfil', icon: <FaUserCircle className="text-purple-400" />, tooltip: 'Editar perfil' },
      { label: 'Segurança', href: '/painel/seguranca', icon: <FaLock className="text-red-400" />, tooltip: 'Senha, 2FA, sessões' },
      { label: 'Preferências', href: '/painel/preferencias', icon: <FaPalette className="text-pink-400" />, tooltip: 'Tema, idioma, acessibilidade' },
      { label: 'Notificações', href: '/painel/notificacoes', icon: <FaBell className="text-yellow-400" />, tooltip: 'Alertas e preferências', badge: 2 },
    ],
  },
  {
    label: 'Empresa',
    tabs: [
      { label: 'Minha Empresa', href: '/painel/empresa', icon: <FaBuilding className="text-blue-400" />, tooltip: 'Dados da empresa' },
      { label: 'Times/Membros', href: '/painel/times', icon: <FaUsers className="text-green-400" />, tooltip: 'Gerenciar membros' },
      { label: 'Planos & Billing', href: '/painel/planos', icon: <FaMoneyBillWave className="text-green-500" />, tooltip: 'Assinatura e pagamentos' },
      { label: 'Integrações', href: '/painel/integracoes', icon: <FaPlug className="text-purple-500" />, tooltip: 'APIs e webhooks' },
    ],
  },
  {
    label: 'Avançado',
    tabs: [
      { label: 'Auditoria', href: '/painel/auditoria', icon: <FaBook className="text-orange-400" />, tooltip: 'Histórico de ações' },
      { label: 'Suporte', href: '/painel/suporte', icon: <FaQuestionCircle className="text-blue-300" />, tooltip: 'Central de ajuda' },
      { label: 'Configurações de Admin', href: '/painel/admin/configuracoes', icon: <FaCog className="text-yellow-400" />, tooltip: 'Administração avançada', admin: true },
    ],
  },
];

export default function PainelLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [search, setSearch] = useState('');
  const fileInputRef = useRef(null);

  // Removido: useEffect para atalhos de teclado

  // Filtro de abas por busca
  const filteredSections = painelSections.map(section => ({
    ...section,
    tabs: section.tabs.filter(tab => tab.label.toLowerCase().includes(search.toLowerCase())),
  })).filter(section => section.tabs.length > 0);

  // Breadcrumbs simples
  const activeTab = painelSections.flatMap(s => s.tabs).find(tab => pathname.startsWith(tab.href));

  return (
    <div className="h-screen min-h-0 flex bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 overflow-hidden">
      <div className="flex-1 flex flex-col h-screen min-h-0 overflow-hidden">
        <Topbar />
        <div className="flex flex-1 min-h-0">
          {/* Sidebar premium acessível, espaçosa, compacta e responsiva */}
          <nav className="relative w-80 min-w-[18rem] max-w-xs shrink-0 border-r border-gray-800 bg-gray-950/80 flex flex-col py-8 px-0 h-full overflow-x-hidden">
            <Link href="/dashboard" legacyBehavior>
              <a className="flex items-center gap-2 px-8 py-2 mb-6 rounded-lg text-sm font-semibold text-blue-400 hover:bg-gray-800/60 transition">
                <FaArrowLeft className="text-blue-400" />
                Voltar para o Dashboard
              </a>
            </Link>
            {/* Avatar, status, upload, mini dashboard */}
            <div className="flex flex-col items-center gap-1 px-8 pb-4 border-b border-gray-800 mb-4">
              <div className="relative group">
                {user.avatar ? (
                  <img src={user.avatar} alt="Avatar" className="w-12 h-12 rounded-full object-cover border-2 border-purple-500" />
                ) : (
                  <span className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center text-2xl font-bold text-white">
                    {user.name[0]}
                  </span>
                )}
                {/* Status online/offline */}
                <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-gray-900 ${user.status === 'online' ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`}></span>
              </div>
              <button
                className="mt-1 flex items-center gap-2 px-3 py-1 rounded bg-gray-800 text-gray-200 hover:bg-purple-700 hover:text-white text-xs font-semibold shadow focus:outline-none focus:ring-2 focus:ring-purple-400"
                onClick={() => fileInputRef.current?.click()}
                type="button"
              >
                <FaCamera className="text-purple-300" /> Trocar avatar
              </button>
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={() => { /* upload logic */ }} />
              <div className="font-bold text-gray-100 text-base mt-1 text-center truncate w-full" title={user.name}>{user.name}</div>
              <div className="text-xs text-gray-400 text-center truncate w-full" title={user.email}>{user.email}</div>
              {/* Mini dashboard de perfil */}
              <div className="flex flex-col items-center gap-0.5 mt-1">
                <span className="text-xs text-gray-400">Plano <span className="font-bold text-blue-400">{user.plan}</span></span>
                <span className="text-xs text-gray-400">Último login: {user.lastLogin}</span>
              </div>
            </div>
            {/* Busca nas abas */}
            <div className="px-8 mb-3">
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  className="w-full bg-gray-900 border border-gray-800 rounded-lg pl-9 pr-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-purple-500"
                  placeholder="Buscar no painel..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
            </div>
            {/* Abas com scroll, espaçamento confortável, scrollbar customizada */}
            <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden pr-2 scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-gray-900">
              {filteredSections.map(section => (
                <div key={section.label} className="mb-4">
                  <div className="font-bold text-gray-400 text-xs px-8 mb-2 tracking-widest uppercase">{section.label}</div>
                  <ul className="flex flex-col gap-2 pb-4">
                    {section.tabs.map((tab) => {
                      const isActive = pathname.startsWith(tab.href);
                      return (
                        <li key={tab.href} className="relative group">
                          <Link href={tab.href} legacyBehavior>
                            <a
                              className={`flex items-center gap-3 px-8 py-3 rounded-lg font-medium text-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950
                                ${isActive ? 'bg-gradient-to-r from-blue-700 to-blue-500 text-white shadow-lg' : 'text-gray-300 hover:bg-gray-800/60 hover:text-blue-300'}
                              `}
                              tabIndex={0}
                              aria-label={tab.label}
                            >
                              {/* Indicador ativo */}
                              {isActive && <span className="absolute left-2 top-1/2 -translate-y-1/2"><FaCircle className="text-blue-400" size={10} /></span>}
                              <span className="relative">
                                {tab.icon}
                                {/* Badge de notificações */}
                                {tab.badge && (
                                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5 font-bold animate-pulse">{tab.badge}</span>
                                )}
                              </span>
                              {tab.label}
                            </a>
                          </Link>
                          {/* Tooltip */}
                          <span className="absolute left-full top-1/2 -translate-y-1/2 ml-2 bg-gray-900 text-gray-200 text-xs rounded px-2 py-1 shadow-lg opacity-0 group-hover:opacity-100 transition pointer-events-none z-50">
                            {tab.tooltip}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
          <main className="flex-1 min-h-0 overflow-y-auto p-6 md:p-10 bg-transparent">
            {/* Breadcrumbs */}
            <div className="mb-6 text-xs text-gray-400 font-semibold flex items-center gap-2">
              <Link href="/painel" className="hover:underline">Painel</Link>
              <span>/</span>
              <span className="text-blue-300">{activeTab?.label || 'Início'}</span>
            </div>
            {/* Aplica foco visível e contraste no botão de salvar alterações */}
            <div className="[&_.btn-salvar]:focus-visible:ring-2 [&_.btn-salvar]:focus-visible:ring-purple-400/80 [&_.btn-salvar]:focus-visible:ring-offset-2 [&_.btn-salvar]:focus-visible:ring-offset-gray-950 [&_.btn-salvar]:hover:bg-purple-800">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
