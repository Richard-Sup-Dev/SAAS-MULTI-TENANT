"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaUserPlus } from "react-icons/fa";
import Link from "next/link";

export default function NovoUsuarioPage() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [perfil, setPerfil] = useState("usuario");
  const [sucesso, setSucesso] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // Aqui você pode integrar com API futuramente
    setTimeout(() => {
      setSucesso(true);
      setLoading(false);
      setNome("");
      setEmail("");
      setSenha("");
      setPerfil("usuario");
      setTimeout(() => router.push("/dashboard/usuarios"), 1200);
    }, 1000);
  }

  return (
    <div className="max-w-lg mx-auto py-10 px-4">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/dashboard/usuarios" className="text-purple-400 hover:underline">Usuários</Link>
        <span className="text-gray-500">/</span>
        <span className="font-bold text-gray-200">Novo Usuário</span>
      </div>
      <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-xl p-8">
        <h1 className="text-xl font-bold mb-6 flex items-center gap-2">
          <FaUserPlus /> Novo Usuário
        </h1>
        {sucesso && (
          <div className="mb-4 p-3 rounded bg-green-800 text-green-200 font-semibold text-sm">Usuário cadastrado com sucesso!</div>
        )}
        <form onSubmit={handleSubmit} className="space-y-5" autoComplete="off">
          <div>
            <label className="block text-gray-300 mb-1 font-medium" htmlFor="nome">Nome</label>
            <input id="nome" type="text" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-400" value={nome} onChange={e => setNome(e.target.value)} required aria-label="Nome" />
          </div>
          <div>
            <label className="block text-gray-300 mb-1 font-medium" htmlFor="email">E-mail</label>
            <input id="email" type="email" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-400" value={email} onChange={e => setEmail(e.target.value)} required aria-label="E-mail" />
          </div>
          <div>
            <label className="block text-gray-300 mb-1 font-medium" htmlFor="senha">Senha</label>
            <input id="senha" type="password" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-400" value={senha} onChange={e => setSenha(e.target.value)} required aria-label="Senha" />
          </div>
          <div>
            <label className="block text-gray-300 mb-1 font-medium" htmlFor="perfil">Perfil</label>
            <select id="perfil" className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-gray-200 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-400" value={perfil} onChange={e => setPerfil(e.target.value)} aria-label="Perfil">
              <option value="usuario">Usuário comum</option>
              <option value="admin">Administrador</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-bold transition focus:outline-none focus:ring-2 focus:ring-purple-400 flex items-center justify-center gap-2"
            aria-label="Cadastrar Usuário"
            disabled={loading}
          >
            {loading ? <span className="loader border-2 border-t-2 border-purple-200 border-t-white rounded-full w-5 h-5 animate-spin"></span> : null}
            {loading ? 'Cadastrando...' : 'Cadastrar Usuário'}
          </button>
        </form>
      </div>
    </div>
  );
}
