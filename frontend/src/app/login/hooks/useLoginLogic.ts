import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginRequest, registerRequest, sendVerificationCode } from "../api";

export function useLoginLogic() {
  const [mode, setMode] = useState<'login' | 'register'>("login");
  const [login, setLogin] = useState({ email: "", password: "" });
  const [register, setRegister] = useState({ name: "", email: "", password: "", terms: false, companyName: "", code: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [sendingCode, setSendingCode] = useState(false);
  const router = useRouter();

  const validateEmail = (email: string) => /.+@.+\..+/.test(email);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (!validateEmail(login.email) || login.password.length < 6) {
        setError("E-mail ou senha inválidos.");
        setLoading(false);
        return;
      }
      const res = await loginRequest(login.email, login.password);
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        setLoading(false);
        router.push("/dashboard");
      } else {
        setError("Erro inesperado no login.");
        setLoading(false);
      }
    } catch (err: any) {
      setError(err?.response?.data?.error || "Erro ao fazer login.");
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (!register.name || !validateEmail(register.email) || register.password.length < 6 || !register.terms || !register.companyName || !register.code) {
        setError("Preencha todos os campos corretamente e informe o código de verificação.");
        setLoading(false);
        return;
      }
      const res = await registerRequest(register.name, register.email, register.password, register.companyName, register.code);
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        setLoading(false);
        router.push("/dashboard");
      } else {
        setError("Erro inesperado no cadastro.");
        setLoading(false);
      }
    } catch (err: any) {
      setError(err?.response?.data?.error || "Erro ao registrar usuário.");
      setLoading(false);
    }
  };

  const handleSendCode = async () => {
    setError("");
    setSendingCode(true);
    try {
      if (!validateEmail(register.email)) {
        setError("Informe um e-mail válido para receber o código.");
        setSendingCode(false);
        return;
      }
      await sendVerificationCode(register.email);
      setCodeSent(true);
    } catch (err: any) {
      setError(err?.response?.data?.error || "Erro ao enviar código de verificação.");
    } finally {
      setSendingCode(false);
    }
  };

  return {
    mode,
    setMode,
    login,
    setLogin,
    register,
    setRegister,
    error,
    setError,
    loading,
    handleLogin,
    handleRegister,
    handleSendCode,
    codeSent,
    sendingCode,
  };
}
