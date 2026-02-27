import React, { useState } from 'react';
import Link from 'next/link';

export default function OnboardingBanner() {
  const [closed, setClosed] = useState(false);
  if (closed) return null;
  return (
    <div style={{ background: '#e0f7fa', padding: 16, borderRadius: 8, margin: '16px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div>
        <b>Bem-vindo(a) à plataforma SaaS!</b> &nbsp;
        <span>Veja o <Link href="/onboarding">guia de primeiros passos</Link> para começar.</span>
      </div>
      <button onClick={() => setClosed(true)} style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer' }} title="Fechar">×</button>
    </div>
  );
}
