"use client";
import React, { useState } from "react";

type AdminUser = {
  name: string;
  email: string;
  role: string;
  status: string;
};
import { FaUserShield, FaUsers, FaBuilding, FaCog, FaChartBar, FaRegEdit, FaTrash, FaPlus, FaRegCheckCircle, FaFilter, FaSearch, FaFileExport, FaBell, FaMoneyCheckAlt, FaKey, FaHistory, FaInfoCircle } from "react-icons/fa";

const adminActions = [
  { icon: <FaUsers className="text-blue-400" />, title: "Gerenciar usuários", desc: "Adicione, edite ou remova usuários da plataforma." },
  { icon: <FaBuilding className="text-green-400" />, title: "Gerenciar empresas", desc: "Controle dados, planos e status das empresas cadastradas." },
  { icon: <FaCog className="text-yellow-400" />, title: "Configurações avançadas", desc: "Ajuste permissões, integrações e preferências globais." },
  { icon: <FaChartBar className="text-purple-400" />, title: "Dashboard administrativo", desc: "Visualize métricas, logs e relatórios de uso." }
];

type AdminUser = {
  id?: string | number;
  name: string;
  email: string;
  role: string;
  status: string;
};

const logsMock = [
  { date: "2026-02-05", action: "Usuário editado", by: "Admin", details: "Alterou permissões de Maria Souza" },
  { date: "2026-02-04", action: "Empresa criada", by: "Admin", details: "Empresa XYZ adicionada" },
  { date: "2026-02-03", action: "Plano alterado", by: "Admin", details: "Plano PRO ativado para Empresa ABC" }
];

const metricsMock = {
  users: 120,
  companies: 15,
  active: 110,
  inactive: 10,
  proPlans: 8
};

const notificationsMock = [
  { msg: "Novo usuário cadastrado: Ana", date: "2026-02-05" },
  { msg: "Empresa XYZ alterou plano", date: "2026-02-04" }
];

const plansMock = [
  { company: "Empresa XYZ", plan: "PRO", status: "Ativo" },
  { company: "Empresa ABC", plan: "Básico", status: "Suspenso" }
];

const auditMock = [
  { user: "Admin", lastLogin: "2026-02-05 09:12", attempts: 1 },
  { user: "Maria Souza", lastLogin: "2026-02-04 18:22", attempts: 2 }
];

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalUser, setModalUser] = useState<AdminUser | null>(null);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [companies, setCompanies] = useState<any[]>([]);
  // Buscar usuários e empresas reais do backend
  React.useEffect(() => {
    async function fetchAdminData() {
      try {
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
        const resUsers = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/user`, {
          headers: { Authorization: token ? `Bearer ${token}` : '' }
        });
        const resCompanies = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/company`, {
          headers: { Authorization: token ? `Bearer ${token}` : '' }
        });
        const usersData = await resUsers.json();
        const companiesData = await resCompanies.json();
        setUsers(Array.isArray(usersData) ? usersData.map((u: any) => ({
          id: u.id,
          name: u.name || '',
          email: u.email || '',
          role: u.role || '',
          status: u.status || 'Ativo'
        })) : []);
        setCompanies(Array.isArray(companiesData) ? companiesData : []);
      } catch {
        setUsers([]);
        setCompanies([]);
      }
    }
    fetchAdminData();
  }, []);

  // Busca e filtro
  const filteredUsers = users.filter(u =>
    (!search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())) &&
    (!filter || u.role === filter)
  );

  // Modal mock
  function handleEdit(user) {
    setModalUser(user);
    setShowModal(true);
  }
  function handleAdd() {
    setModalUser(null);
    setShowModal(true);
  }
  function handleCloseModal() {
    setShowModal(false);
    setModalUser(null);
  }

  // Exportação mock
  function handleExport() {
    alert("Exportação de dados (mock)");
  }

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12 px-4">
      <div className="w-full max-w-4xl bg-gray-900 border border-gray-800 rounded-2xl shadow-xl p-8 flex flex-col items-center gap-8 animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <FaUserShield className="text-blue-400 text-3xl" />
          <h1 className="text-2xl font-bold text-white">Administração</h1>
          <span className="ml-2 text-gray-400" title="Documentação"><FaInfoCircle /></span>
        </div>
        <p className="text-gray-300 text-center max-w-lg mb-4">
          Gerencie usuários, empresas, permissões e configurações globais da plataforma SaaS PRO.
        </p>
        {/* Dashboard de métricas */}
        <div className="w-full grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 flex flex-col items-center">
            <FaUsers className="text-blue-400 text-2xl mb-1" />
            <span className="text-white font-bold text-lg">{metricsMock.users}</span>
            <span className="text-gray-300 text-xs">Usuários</span>
          </div>
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 flex flex-col items-center">
            <FaBuilding className="text-green-400 text-2xl mb-1" />
            <span className="text-white font-bold text-lg">{metricsMock.companies}</span>
            <span className="text-gray-300 text-xs">Empresas</span>
          </div>
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 flex flex-col items-center">
            <FaRegCheckCircle className="text-green-400 text-2xl mb-1" />
            <span className="text-white font-bold text-lg">{metricsMock.active}</span>
            <span className="text-gray-300 text-xs">Ativos</span>
          </div>
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 flex flex-col items-center">
            <FaTrash className="text-red-400 text-2xl mb-1" />
            <span className="text-white font-bold text-lg">{metricsMock.inactive}</span>
            <span className="text-gray-300 text-xs">Inativos</span>
          </div>
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 flex flex-col items-center">
            <FaMoneyCheckAlt className="text-yellow-400 text-2xl mb-1" />
            <span className="text-white font-bold text-lg">{metricsMock.proPlans}</span>
            <span className="text-gray-300 text-xs">Planos PRO</span>
          </div>
        </div>
        {/* Filtros e busca */}
        <div className="w-full flex flex-col md:flex-row gap-2 items-center mb-4">
          <div className="flex items-center gap-2">
            <FaFilter className="text-gray-400" />
            <select className="bg-gray-800 border border-gray-700 text-gray-200 rounded px-2 py-1" value={filter} onChange={e => setFilter(e.target.value)}>
              <option value="">Todos</option>
              <option value="Administrador">Administrador</option>
              <option value="Gestor">Gestor</option>
              <option value="Usuário">Usuário</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <FaSearch className="text-gray-400" />
            <input className="bg-gray-800 border border-gray-700 text-gray-200 rounded px-2 py-1" placeholder="Buscar usuário ou e-mail..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <button className="px-4 py-2 rounded bg-blue-700 hover:bg-blue-800 text-white font-semibold flex items-center gap-2" onClick={handleExport} title="Exportar dados"><FaFileExport /> Exportar</button>
        </div>
        {/* Usuários administrativos */}
        <div className="w-full">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><FaUsers className="text-blue-400" /> Usuários Administrativos</h2>
          <table className="w-full text-xs text-gray-300 bg-gray-800 rounded-lg border border-gray-700">
            <thead>
              <tr>
                <th className="px-2 py-1">Nome</th>
                <th className="px-2 py-1">E-mail</th>
                <th className="px-2 py-1">Função</th>
                <th className="px-2 py-1">Status</th>
                <th className="px-2 py-1">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u, idx) => (
                <tr key={idx} className="border-t border-gray-700">
                  <td className="px-2 py-1">{u.name}</td>
                  <td className="px-2 py-1">{u.email}</td>
                  <td className="px-2 py-1">{u.role}</td>
                  <td className="px-2 py-1">{u.status === "Ativo" ? <span className="text-green-400 font-semibold">Ativo</span> : <span className="text-red-400 font-semibold">Inativo</span>}</td>
                  <td className="px-2 py-1 flex gap-2">
                    <button className="px-2 py-1 rounded bg-blue-700 hover:bg-blue-800 text-white text-xs flex items-center gap-1" title="Editar" onClick={()=>handleEdit(u)}><FaRegEdit /></button>
                    <button className="px-2 py-1 rounded bg-red-700 hover:bg-red-800 text-white text-xs flex items-center gap-1" title="Remover"><FaTrash /></button>
                    <button className="px-2 py-1 rounded bg-green-700 hover:bg-green-800 text-white text-xs flex items-center gap-1" title="Ativar"><FaRegCheckCircle /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Adicionar novo usuário (mock) */}
        <div className="w-full flex items-center gap-2 mt-6">
          <button className="px-4 py-2 rounded bg-green-700 hover:bg-green-800 text-white font-semibold transition-all shadow-sm focus:ring-2 focus:ring-green-400 flex items-center gap-2" title="Adicionar novo usuário" onClick={handleAdd}>
            <FaPlus /> Adicionar novo usuário
          </button>
        </div>
        {/* Modal de edição/adicionar usuário (mock) */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
            <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8 w-full max-w-md flex flex-col gap-4">
              <h3 className="text-xl font-bold text-white mb-2">{modalUser ? "Editar usuário" : "Adicionar usuário"}</h3>
              <input className="rounded bg-gray-800 border border-gray-700 text-gray-200 px-3 py-2" placeholder="Nome" defaultValue={modalUser?.name || ""} />
              <input className="rounded bg-gray-800 border border-gray-700 text-gray-200 px-3 py-2" placeholder="E-mail" defaultValue={modalUser?.email || ""} />
              <select className="rounded bg-gray-800 border border-gray-700 text-gray-200 px-3 py-2" defaultValue={modalUser?.role || "Usuário"}>
                <option>Administrador</option>
                <option>Gestor</option>
                <option>Usuário</option>
              </select>
              <div className="flex gap-2 mt-2">
                <button className="px-4 py-2 rounded bg-green-700 hover:bg-green-800 text-white font-semibold" onClick={handleCloseModal}>Salvar</button>
                <button className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold" onClick={handleCloseModal}>Cancelar</button>
              </div>
            </div>
          </div>
        )}
        {/* Logs de ações administrativas */}
        <div className="w-full mt-8">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><FaHistory className="text-gray-400" /> Logs de ações</h2>
          <table className="w-full text-xs text-gray-300 bg-gray-800 rounded-lg border border-gray-700">
            <thead>
              <tr>
                <th className="px-2 py-1">Data</th>
                <th className="px-2 py-1">Ação</th>
                <th className="px-2 py-1">Por</th>
                <th className="px-2 py-1">Detalhes</th>
              </tr>
            </thead>
            <tbody>
              {logsMock.map((l, idx) => (
                <tr key={idx} className="border-t border-gray-700">
                  <td className="px-2 py-1">{l.date}</td>
                  <td className="px-2 py-1">{l.action}</td>
                  <td className="px-2 py-1">{l.by}</td>
                  <td className="px-2 py-1">{l.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Notificações administrativas */}
        <div className="w-full mt-8">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><FaBell className="text-yellow-400" /> Notificações</h2>
          <ul className="text-gray-300 text-sm flex flex-col gap-1">
            {notificationsMock.map((n, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="text-xs text-gray-500">{n.date}</span>
                <span>{n.msg}</span>
              </li>
            ))}
          </ul>
        </div>
        {/* Gestão de planos */}
        <div className="w-full mt-8">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><FaMoneyCheckAlt className="text-yellow-400" /> Gestão de planos</h2>
          <table className="w-full text-xs text-gray-300 bg-gray-800 rounded-lg border border-gray-700">
            <thead>
              <tr>
                <th className="px-2 py-1">Empresa</th>
                <th className="px-2 py-1">Plano</th>
                <th className="px-2 py-1">Status</th>
              </tr>
            </thead>
            <tbody>
              {plansMock.map((p, idx) => (
                <tr key={idx} className="border-t border-gray-700">
                  <td className="px-2 py-1">{p.company}</td>
                  <td className="px-2 py-1">{p.plan}</td>
                  <td className="px-2 py-1">{p.status === "Ativo" ? <span className="text-green-400 font-semibold">Ativo</span> : <span className="text-red-400 font-semibold">Suspenso</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Auditoria de login/admin */}
        <div className="w-full mt-8">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><FaKey className="text-blue-400" /> Auditoria de login/admin</h2>
          <table className="w-full text-xs text-gray-300 bg-gray-800 rounded-lg border border-gray-700">
            <thead>
              <tr>
                <th className="px-2 py-1">Usuário</th>
                <th className="px-2 py-1">Último login</th>
                <th className="px-2 py-1">Tentativas</th>
              </tr>
            </thead>
            <tbody>
              {auditMock.map((a, idx) => (
                <tr key={idx} className="border-t border-gray-700">
                  <td className="px-2 py-1">{a.user}</td>
                  <td className="px-2 py-1">{a.lastLogin}</td>
                  <td className="px-2 py-1">{a.attempts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Tooltips e documentação contextual */}
        <div className="w-full mt-8 text-xs text-gray-400">
          <span title="Aqui você pode gerenciar todos os aspectos administrativos da plataforma. Passe o mouse sobre os ícones para ver dicas.">Dica: Passe o mouse sobre os ícones para ver dicas de cada ação.</span>
        </div>
      </div>
    </div>
  );
}
