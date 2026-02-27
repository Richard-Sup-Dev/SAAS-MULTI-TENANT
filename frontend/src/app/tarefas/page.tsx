"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthRedirect } from '../hooks/useAuthRedirect';

export default function TarefasPage() {
  useAuthRedirect();
  const [tarefas, setTarefas] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) return;
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333'}/task`, {
      headers: { Authorization: token ? `Bearer ${token}` : '' },
    })
      .then(async (res) => {
        if (res.ok) setTarefas(await res.json());
        else if (res.status === 401 || res.status === 403) router.push("/login");
        else setError("Erro ao buscar tarefas");
        setLoading(false);
      });
  }, [router]);

  if (loading) return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-950 to-gray-800">
      <span className="text-white text-lg animate-pulse">Carregando...</span>
    </main>
  );
  if (error) return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-950 to-gray-800">
      <span className="text-red-400 text-lg font-bold">{error}</span>
    </main>
  );

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-800 flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold text-white mb-6">Tarefas</h1>
      <div className="bg-gray-900 rounded-lg shadow-lg p-6 w-full max-w-xl">
        <ul className="divide-y divide-gray-800">
          {tarefas.map((t) => (
            <li key={t.id} className="py-4">
              <div className="font-bold text-blue-300 text-lg">{t.title}</div>
              <div className="text-gray-300">Status: {t.status}</div>
              <div className="text-gray-300">Descrição: {t.description || "-"}</div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

