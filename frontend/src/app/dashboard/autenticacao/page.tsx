"use client";
import React, { useState } from "react";
import { FaLock, FaKey, FaFingerprint, FaUserShield, FaGoogle, FaMicrosoft, FaGithub, FaInfoCircle, FaHistory } from "react-icons/fa";

const MOCK_USER_ROLE = "admin"; // Troque para "user" para testar permissões

type LogType = {
  tipo: string;
  status: string;
  data: string;
  ip?: string;
};

  const [logs, setLogs] = useState<LogType[]>([]);
    // Buscar logs reais do backend
    React.useEffect(() => {
      async function fetchLogs() {
        try {
          const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/differentials/audit`, {
            headers: { Authorization: token ? `Bearer ${token}` : '' }
          });
          if (!res.ok) throw new Error('Erro ao buscar logs');
          const data = await res.json();
          const logsAdapted = Array.isArray(data) ? data.map((l: any) => ({
            tipo: l.type || l.tipo || 'Desconhecido',
            status: l.status || 'Desconhecido',
            data: l.createdAt ? new Date(l.createdAt).toLocaleString('pt-BR') : '',
            ip: l.ip || '',
          })) : [];
          setLogs(logsAdapted);
        } catch (e) {
          setLogs([]);
        }
      }
      fetchLogs();
    }, []);
  // 2FA
  const [modal2FA, setModal2FA] = useState(false);
  const [qrcode, setQrcode] = useState("otpauth://totp/SaaS:admin?secret=MOCKSECRET&issuer=SaaS");
  const [codigo2fa, setCodigo2fa] = useState("");
  const [ativado2fa, setAtivado2fa] = useState(false);
  const [feedback2fa, setFeedback2fa] = useState("");

  // SSO
  const [modalSSO, setModalSSO] = useState(false);
  const [provedores, setProvedores] = useState([
    { nome: "Google", ativo: true, icon: <FaGoogle className="text-red-400" /> },
    { nome: "Microsoft", ativo: false, icon: <FaMicrosoft className="text-blue-400" /> },
    { nome: "GitHub", ativo: false, icon: <FaGithub className="text-gray-300" /> },
  ]);
  const [feedbackSSO, setFeedbackSSO] = useState("");

  // Permissões
  const isAdmin = MOCK_USER_ROLE === "admin";

  // Handlers 2FA
  function handleAtivar2FA() {
    if (codigo2fa === "123456") {
      setAtivado2fa(true);
      setFeedback2fa("2FA ativado com sucesso!");
      setModal2FA(false);
    } else {
      setFeedback2fa("Código inválido. Tente novamente.");
    }
  }
  function handleDesativar2FA() {
    setAtivado2fa(false);
    setFeedback2fa("2FA desativado.");
  }

  // Handlers SSO
  function handleToggleSSO(idx: number) {
    setProvedores(prev => prev.map((p, i) => i === idx ? { ...p, ativo: !p.ativo } : p));
    setFeedbackSSO("Status do provedor atualizado.");
    setTimeout(() => setFeedbackSSO(""), 2000);
  }

  return (
    <div className="w-full flex flex-col items-center py-10 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 min-h-screen">
      <div className="w-full max-w-3xl flex flex-col items-center mb-8 mx-auto">
        <h1 className="text-3xl font-bold flex items-center gap-2 text-white drop-shadow-sm mb-4">
          <FaLock className="text-purple-400" /> Autenticação & SSO
          <a href="https://docs.seguranca.mock" target="_blank" rel="noopener" className="ml-2 text-gray-400 hover:text-green-400" title="Documentação de segurança"><FaInfoCircle /></a>
        </h1>
        <p className="text-gray-300 text-center mb-6 max-w-xl">
          Gerencie métodos de autenticação avançada, como autenticação em dois fatores (2FA) e Single Sign-On (SSO), para garantir máxima segurança e praticidade aos usuários da sua plataforma.
        </p>
      </div>
      <div className="w-full max-w-3xl grid md:grid-cols-2 gap-8 mx-auto">
        {/* 2FA */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-xl p-8 flex flex-col items-center gap-4">
          <FaKey className="text-blue-400 text-4xl" />
          <h2 className="text-xl font-bold text-white">Autenticação 2FA</h2>
          <p className="text-gray-300 text-center">
            Adicione uma camada extra de proteção exigindo um segundo fator de autenticação (app autenticador, SMS ou e-mail) no login dos usuários.
          </p>
          {ativado2fa ? (
            <>
              <span className="text-green-400 font-semibold">2FA Ativado</span>
              {isAdmin && (
                <button className="px-4 py-2 rounded-lg bg-red-700 hover:bg-red-800 text-white font-semibold transition-all shadow-sm focus:ring-2 focus:ring-red-400" onClick={handleDesativar2FA}>
                  Desativar 2FA
                </button>
              )}
            </>
          ) : (
            <>
              {isAdmin && (
                <button className="px-4 py-2 rounded-lg bg-green-700 hover:bg-green-800 text-white font-semibold transition-all shadow-sm focus:ring-2 focus:ring-green-400" onClick={() => setModal2FA(true)}>
                  Configurar 2FA
                </button>
              )}
            </>
          )}
          {feedback2fa && <div className="text-sm text-green-400 mt-2">{feedback2fa}</div>}
        </div>
        {/* SSO */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-xl p-8 flex flex-col items-center gap-4">
          <FaUserShield className="text-yellow-400 text-4xl" />
          <h2 className="text-xl font-bold text-white">Single Sign-On (SSO)</h2>
          <p className="text-gray-300 text-center">
            Permita que usuários acessem a plataforma usando provedores externos (Google, Microsoft, etc.), facilitando o acesso e centralizando a gestão de identidade.
          </p>
          <div className="flex flex-col gap-2 w-full">
            {provedores.map((p, idx) => (
              <div key={p.nome} className="flex items-center justify-between bg-gray-800 rounded-lg px-4 py-2">
                <span className="flex items-center gap-2 text-white">{p.icon} {p.nome}</span>
                {isAdmin ? (
                  <button className={`px-3 py-1 rounded-lg text-xs font-semibold shadow-sm focus:ring-2 ${p.ativo ? 'bg-green-700 hover:bg-green-800 text-white focus:ring-green-400' : 'bg-gray-700 hover:bg-gray-800 text-gray-200 focus:ring-gray-400'}`} onClick={() => handleToggleSSO(idx)}>
                    {p.ativo ? 'Desativar' : 'Ativar'}
                  </button>
                ) : (
                  <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${p.ativo ? 'bg-green-700 text-white' : 'bg-gray-700 text-gray-200'}`}>{p.ativo ? 'Ativo' : 'Inativo'}</span>
                )}
              </div>
            ))}
          </div>
          {feedbackSSO && <div className="text-sm text-green-400 mt-2">{feedbackSSO}</div>}
        </div>
      </div>
      {/* Modal 2FA */}
      {modal2FA && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
            <FaKey className="text-blue-400 text-4xl mb-2" />
            <div className="font-bold text-lg text-white mb-2">Configurar 2FA</div>
            <div className="w-full text-gray-300 text-sm flex flex-col gap-2">
              <span>1. Escaneie o QR Code no seu app autenticador:</span>
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=otpauth://totp/SaaS:admin?secret=MOCKSECRET&issuer=SaaS" alt="QR Code 2FA" className="mx-auto my-2 rounded-lg border border-gray-700" />
              <span className="text-xs text-gray-400">Chave manual: <b>MOCKSECRET</b></span>
              <span>2. Digite o código gerado:</span>
              <input className="rounded bg-gray-800 border border-gray-700 text-gray-200 px-3 py-2" placeholder="Código 2FA" value={codigo2fa} onChange={e => setCodigo2fa(e.target.value)} aria-label="Código 2FA" />
            </div>
            <div className="flex gap-2 mt-4">
              <button className="px-4 py-2 rounded-lg bg-green-700 hover:bg-green-800 text-white font-semibold transition-all shadow-sm focus:ring-2 focus:ring-green-400" onClick={handleAtivar2FA}>Ativar</button>
              <button className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition-all shadow-sm focus:ring-2 focus:ring-gray-400" onClick={() => setModal2FA(false)}>Cancelar</button>
            </div>
            {feedback2fa && <div className="text-sm text-red-400 mt-2">{feedback2fa}</div>}
          </div>
        </div>
      )}
      {/* Modal SSO (mock) */}
      {modalSSO && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center gap-3">
            <FaUserShield className="text-yellow-400 text-4xl mb-2" />
            <div className="font-bold text-lg text-white mb-2">Configurar SSO</div>
            <div className="w-full text-gray-300 text-sm flex flex-col gap-2">
              <span>Para ativar SSO, configure o provedor externo e informe o callback:</span>
              <span className="text-xs text-gray-400">Exemplo de callback: <b>https://suaapp.com/api/auth/sso/callback</b></span>
              <span>Consulte a <a href="https://docs.seguranca.mock/sso" className="text-blue-400 underline" target="_blank" rel="noopener">documentação</a> para detalhes.</span>
            </div>
            <div className="flex gap-2 mt-4">
              <button className="px-4 py-2 rounded-lg bg-purple-700 hover:bg-purple-800 text-white font-semibold transition-all shadow-sm focus:ring-2 focus:ring-purple-400" onClick={() => setModalSSO(false)}>Fechar</button>
            </div>
          </div>
        </div>
      )}
      {/* Logs/histórico */}
      <div className="w-full max-w-3xl mt-12 mx-auto">
        <div className="flex items-center gap-2 mb-2 text-white font-bold text-lg"><FaHistory className="text-gray-400" /> Histórico de autenticação</div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl shadow p-4">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-gray-400">
                <th className="py-2">Tipo</th>
                <th className="py-2">Status</th>
                <th className="py-2">Data/Hora</th>
                <th className="py-2">IP</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log, idx) => (
                <tr key={idx} className="border-b border-gray-800 last:border-0">
                  <td className="py-2 text-white">{log.tipo}</td>
                  <td className={`py-2 font-semibold ${log.status === 'Sucesso' ? 'text-green-400' : 'text-red-400'}`}>{log.status}</td>
                  <td className="py-2 text-gray-300">{log.data}</td>
                  <td className="py-2 text-gray-300">{log.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
