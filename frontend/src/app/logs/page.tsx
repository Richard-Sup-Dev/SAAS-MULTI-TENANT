"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthRedirect } from '../hooks/useAuthRedirect';

export default function LogsPage() {
  useAuthRedirect();
  const [logs, setLogs] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) return;
    fetch("http://localhost:4000/logs", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (res.ok) setLogs(await res.json());
        else if (res.status === 401 || res.status === 403) router.push("/login");
        else setError("Erro ao buscar logs");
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
      <h1 className="text-3xl font-bold text-white mb-6">Logs</h1>
      <div className="bg-gray-900 rounded-lg shadow-lg p-6 w-full max-w-xl">
        <ul className="divide-y divide-gray-800">
          {logs.map((l) => (
            <li key={l.id} className="py-4">
              <div className="font-bold text-blue-300 text-lg">{l.action}</div>
              <div className="text-gray-300">Usuário: {l.userId || "-"}</div>
              <div className="text-gray-300">Data: {new Date(l.createdAt).toLocaleString()}</div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
