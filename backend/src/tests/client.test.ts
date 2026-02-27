
import { prisma } from '../prisma';
import request from 'supertest';
import app from '../app';
import { cleanDatabase } from './cleanDb';

describe('Cliente API', () => {
  let token: string;
    let clientId: string;
    let companyId: string;

  beforeAll(async () => {
    await cleanDatabase();
    // Busca plano Basic diretamente do banco
    const basicPlan = await prisma.plan.findFirst({ where: { name: 'Basic' } });
    if (!basicPlan) throw new Error('Plano Basic não encontrado. Rode o seed antes de testar.');
    const planId = basicPlan.id;
    const companyRes = await request(app)
      .post('/companies')
      .set('Authorization', `Bearer demo-token`)
      .send({ name: 'Empresa Teste Cliente', planId });
    companyId = companyRes.body.id;
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('deve criar um cliente', async () => {
    const res = await request(app)
      .post('/clients')
      .set('Authorization', `Bearer demo-token`)
      .send({ name: 'Cliente Teste', email: 'cliente@teste.com', phone: '123456789', companyId });
    expect(res.status).toBe(201);
    expect(res.body.name).toBe('Cliente Teste');
    clientId = res.body.id;
    console.log('[TESTE] clientId criado:', clientId);
  });

  it('deve buscar um cliente', async () => {
    console.log('[TESTE] buscando clientId:', clientId);
    const res = await request(app)
      .get(`/clients/${clientId}`)
      .set('Authorization', `Bearer demo-token`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(clientId);
  });

  it('deve atualizar um cliente', async () => {
    console.log('[TESTE] atualizando clientId:', clientId);
    const res = await request(app)
      .put(`/clients/${clientId}`)
      .set('Authorization', `Bearer demo-token`)
      .send({ name: 'Cliente Atualizado' });
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Cliente Atualizado');
  });

  it('deve deletar um cliente', async () => {
    console.log('[TESTE] deletando clientId:', clientId);
    const res = await request(app)
      .delete(`/clients/${clientId}`)
      .set('Authorization', `Bearer demo-token`);
    expect(res.status).toBe(204);
  });
});
