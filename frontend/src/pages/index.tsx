import React from 'react';
import { useTranslation } from 'react-i18next';
import OnboardingBanner from '../components/OnboardingBanner';

export default function Home() {
  const { t, i18n } = useTranslation();
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[var(--background)] text-[var(--foreground)] px-4">
      <OnboardingBanner />
      <h1 className="text-3xl md:text-5xl font-bold mb-4 mt-8 text-center" tabIndex={0}>{t('welcome')}</h1>
      <p className="text-lg md:text-xl text-center max-w-xl mb-8" tabIndex={0}>
        Gerencie empresas, usuários, clientes e tarefas de forma eficiente.
      </p>
      <a href="/onboarding" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 transition" tabIndex={0} aria-label="Guia de primeiros passos">
        Guia de primeiros passos
      </a>
      <div className="mt-6 flex gap-2">
        <button onClick={() => i18n.changeLanguage('pt')} className="px-3 py-1 rounded border">PT</button>
        <button onClick={() => i18n.changeLanguage('en')} className="px-3 py-1 rounded border">EN</button>
      </div>
    </main>
  );
}
