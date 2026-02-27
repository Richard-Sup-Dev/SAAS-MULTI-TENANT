import { prisma } from '../prisma';
require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });

import request from 'supertest';
import app from '../app';

describe('Diferenciais API', () => {
  const token = 'demo-token';
  let companyId = '';
  let planId = '';

  beforeAll(async () => {
    // Busca plano Basic diretamente do banco
    const basicPlan = await prisma.plan.findFirst({ where: { name: 'Basic' } });
    if (!basicPlan) throw new Error('Plano Basic não encontrado. Rode o seed antes de testar.');
    planId = basicPlan.id;
    // Cria empresa de teste
    const res = await request(app)
      .post('/companies')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Empresa Diff', planId });
    companyId = res.body.id;
    // Monkeypatch: sobrescreve o companyId do demo-token para o id real criado
    process.env.DEMO_COMPANY_ID = companyId;
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('registra e lista webhooks', async () => {
    await request(app)
      .post('/differentials/webhooks/register')
      .set('Authorization', `Bearer ${token}`)
      .send({ url: 'http://localhost/webhook', event: 'user.created' });
    // Aguarda propagação no banco (Neon pode ser eventual)
    await new Promise(r => setTimeout(r, 600));

    const res = await request(app)
      .get('/differentials/webhooks')
      .set('Authorization', `Bearer ${token}`);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('gera relatório de usuários', async () => {
    const res = await request(app)
      .get('/differentials/reports/user-count')
      .set('Authorization', `Bearer ${token}`);
    expect(res.body).toHaveProperty('count');
  });

  it('consulta auditoria', async () => {
    const res = await request(app)
      .get('/differentials/audit')
      .set('Authorization', `Bearer ${token}`);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('consulta analytics', async () => {
    const res = await request(app)
      .get('/differentials/analytics/logins')
      .set('Authorization', `Bearer ${token}`);
    expect(res.body).toHaveProperty('count');
  });

  it('envia notificação simulada', async () => {
    const res = await request(app)
      .post('/differentials/notifications/send')
      .set('Authorization', `Bearer ${token}`)
      .send({ userId: 'demo', companyId, type: 'INAPP', message: 'Teste' });
    expect(res.body).toHaveProperty('message');
  });

  it('exporta usuários', async () => {
    const res = await request(app)
      .get('/differentials/export/users')
      .set('Authorization', `Bearer ${token}`);
    expect(res.headers['content-type']).toContain('application/json');
    expect(res.text).toContain('[');
  });
});
