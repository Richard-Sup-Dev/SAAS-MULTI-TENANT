

import request from 'supertest';
import app from '../app';
import { prisma } from '../prisma';
import { cleanDatabase } from './cleanDb';


afterAll(async () => {
  await prisma.$disconnect();
});

describe('Empresa API', () => {
  const token = 'demo-token';
  let empresaId: string;
  let planId: string;
  let adminEmail: string;
  let adminPassword: string;

  beforeAll(async () => {
    await cleanDatabase();
    // Busca planId do plano "Basic" diretamente do banco
    const basicPlan = await prisma.plan.findFirst({ where: { name: 'Basic' } });
    if (!basicPlan) throw new Error('Plano Basic não encontrado no banco. Rode o seed antes de testar.');
    planId = basicPlan.id;

    // Cria empresa de teste
    const uniqueName = `Empresa Teste CRUD ${Date.now()}`;
    const res = await request(app)
      .post('/companies')
      .send({ name: uniqueName, planId });
    empresaId = res.body.id;

    // Cria ADMIN para a empresa criada
    adminEmail = `admin_${Date.now()}@empresa.com`;
    adminPassword = 'admin123';
    await request(app)
      .post('/users')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'AdminTest', email: adminEmail, password: adminPassword, role: 'ADMIN', companyId: empresaId });
  });

  it('deve criar uma empresa', async () => {
    const uniqueName = `Empresa Teste CRUD ${Date.now()}-nova`;
    const res = await request(app)
      .post('/companies')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: uniqueName, planId });
    expect(res.status).toBe(201);
    expect(res.body.name).toBe(uniqueName);
    empresaId = res.body.id;
    console.log('[TESTE] empresaId criado:', empresaId);
  });

  it('deve buscar uma empresa', async () => {
    console.log('[TESTE] buscando empresaId:', empresaId);
    const res = await request(app)
      .get(`/companies/${empresaId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(empresaId);
  });

  it('deve atualizar uma empresa', async () => {
    console.log('[TESTE] atualizando empresaId:', empresaId);
    const res = await request(app)
      .put(`/companies/${empresaId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Empresa Atualizada CRUD' });
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Empresa Atualizada CRUD');
  });

  it('deve deletar uma empresa', async () => {
    console.log('[TESTE] deletando empresaId:', empresaId);
    // Garante que todos os usuários da empresa sejam removidos diretamente via Prisma
    await prisma.task.deleteMany({ where: { companyId: empresaId } });
    await prisma.client.deleteMany({ where: { companyId: empresaId } });
    await prisma.user.deleteMany({ where: { companyId: empresaId } });
    await prisma.log.deleteMany({ where: { companyId: empresaId } });
    const res = await request(app)
      .delete(`/companies/${empresaId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(204);
  });
});
