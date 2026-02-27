"use client";
import React, { useState } from "react";
import { FaRocket, FaUserPlus, FaBuilding, FaUsers, FaCheckCircle, FaArrowRight, FaArrowLeft, FaInfoCircle } from "react-icons/fa";

const stepsMock = [
  {
    icon: <FaUserPlus className="text-blue-400 text-3xl" />,
    title: "Crie sua conta",
    description: "Cadastre-se rapidamente para começar a usar a plataforma SaaS PRO.",
    form: (
      <form className="flex flex-col gap-2 mt-3">
        <input className="rounded bg-gray-800 border border-gray-700 text-gray-200 px-3 py-2" placeholder="Nome completo" required />
        <input className="rounded bg-gray-800 border border-gray-700 text-gray-200 px-3 py-2" placeholder="E-mail" type="email" required />
        <input className="rounded bg-gray-800 border border-gray-700 text-gray-200 px-3 py-2" placeholder="Senha" type="password" required />
      </form>
    )
  },
  {
    icon: <FaBuilding className="text-green-400 text-3xl" />,
    title: "Configure sua empresa",
    description: "Adicione os dados da sua empresa e personalize o ambiente.",
    form: (
      <form className="flex flex-col gap-2 mt-3">
        <input className="rounded bg-gray-800 border border-gray-700 text-gray-200 px-3 py-2" placeholder="Nome da empresa" required />
        <input className="rounded bg-gray-800 border border-gray-700 text-gray-200 px-3 py-2" placeholder="CNPJ ou ID fiscal" />
        <input className="rounded bg-gray-800 border border-gray-700 text-gray-200 px-3 py-2" placeholder="Segmento" />
      </form>
    )
  },
  {
    icon: <FaUsers className="text-purple-400 text-3xl" />,
    title: "Convide sua equipe",
    description: "Convide colaboradores para sua organização e defina permissões.",
    form: (
      <form className="flex flex-col gap-2 mt-3">
        <input className="rounded bg-gray-800 border border-gray-700 text-gray-200 px-3 py-2" placeholder="E-mail do colaborador" type="email" />
        <select className="rounded bg-gray-800 border border-gray-700 text-gray-200 px-3 py-2">
          <option>Permissão</option>
          <option>Administrador</option>
          <option>Usuário</option>
        </select>
        <button className="px-3 py-2 rounded bg-green-700 hover:bg-green-800 text-white font-semibold mt-2 w-fit" type="button">Adicionar</button>
      </form>
    )
  },
  {
    icon: <FaRocket className="text-yellow-400 text-3xl" />,
    title: "Comece a usar!",
    description: "Explore recursos, crie projetos e aproveite o melhor do SaaS PRO.",
    form: null
  }
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);

  // Barra de progresso
  const progress = ((currentStep) / (stepsMock.length - 1)) * 100;

  function handleNext() {
    if (currentStep < stepsMock.length - 1) {
      setCurrentStep(s => s + 1);
    } else {
      setCompleted(true);
    }
  }
  function handleBack() {
    if (currentStep > 0) setCurrentStep(s => s - 1);
  }
  function handleSkip() {
    setCurrentStep(stepsMock.length - 1);
  }

  return (
    <div className="w-full flex flex-col items-center py-12 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 min-h-screen">
      <div className="w-full max-w-2xl flex flex-col items-center mb-10 mx-auto">
        <h1 className="text-3xl font-bold flex items-center gap-2 text-white drop-shadow-sm mb-2">
          <FaRocket className="text-yellow-400" /> Onboarding SaaS PRO
          <a href="https://docs.saaspro.mock/onboarding" target="_blank" rel="noopener" className="ml-2 text-gray-400 hover:text-green-400" title="Documentação de onboarding"><FaInfoCircle /></a>
        </h1>
        <p className="text-gray-300 text-center mb-6 max-w-lg">
          Siga os passos abaixo para configurar sua conta e começar a usar todos os recursos da plataforma.
        </p>
        {/* Barra de progresso */}
        <div className="w-full bg-gray-800 rounded-full h-3 mt-2 mb-4">
          <div className="bg-green-500 h-3 rounded-full transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>
      {!completed ? (
        <div className="w-full max-w-2xl flex flex-col gap-8 mx-auto">
          {stepsMock.map((step, idx) => (
            <div key={idx} className={`flex items-center gap-6 p-6 rounded-2xl border shadow-xl transition-all
              ${idx < currentStep ? 'bg-gray-900 border-green-700' : idx === currentStep ? 'bg-gray-800 border-yellow-400' : 'bg-gray-900 border-gray-800 opacity-60'}
            `}>
              <div>{step.icon}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg font-bold text-white">{step.title}</span>
                  {idx < currentStep && <FaCheckCircle className="text-green-400" title="Concluído" />}
                  {idx === currentStep && <span className="text-xs bg-yellow-400 text-gray-900 px-2 py-1 rounded-full font-semibold">Em andamento</span>}
                </div>
                <div className="text-gray-300 text-sm">{step.description}</div>
                {idx === currentStep && step.form}
              </div>
              {idx === currentStep && (
                <div className="flex flex-col gap-2 items-end ml-4">
                  <div className="flex gap-2">
                    <button className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-800 text-gray-200 font-semibold transition-all shadow-sm focus:ring-2 focus:ring-gray-400 flex items-center gap-2" onClick={handleBack} disabled={currentStep === 0}><FaArrowLeft /> Voltar</button>
                    {currentStep < stepsMock.length - 1 && (
                      <button className="px-4 py-2 rounded-lg bg-green-700 hover:bg-green-800 text-white font-semibold transition-all shadow-sm focus:ring-2 focus:ring-green-400 flex items-center gap-2" onClick={handleNext}>Avançar <FaArrowRight /></button>
                    )}
                    {currentStep < stepsMock.length - 2 && (
                      <button className="px-4 py-2 rounded-lg bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold transition-all shadow-sm focus:ring-2 focus:ring-yellow-300 flex items-center gap-2" onClick={handleSkip}>Pular</button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="w-full max-w-2xl flex flex-col items-center gap-6 mx-auto mt-10 animate-fade-in">
          <div className="flex flex-col items-center gap-2">
            <FaCheckCircle className="text-green-400 text-5xl mb-2" />
            <div className="text-2xl font-bold text-white mb-2">Onboarding concluído!</div>
            <div className="text-gray-300 text-center mb-4">Sua conta está pronta para uso. Explore os recursos do SaaS PRO e comece agora mesmo.</div>
          </div>
          <div className="flex gap-4 mt-2">
            <a href="/dashboard" className="px-6 py-3 rounded-lg bg-green-700 hover:bg-green-800 text-white font-semibold transition-all shadow-sm focus:ring-2 focus:ring-green-400 text-lg">Ir para Dashboard</a>
            <a href="/dashboard/seguranca" className="px-6 py-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold transition-all shadow-sm focus:ring-2 focus:ring-blue-400 text-lg">Ver Segurança</a>
          </div>
        </div>
      )}
    </div>
  );
}
