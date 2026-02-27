
import { prisma } from '../prisma';
import request from 'supertest';
import app from '../app';
import { cleanDatabase } from './cleanDb';

describe('Usuário API', () => {
  let token: string;
    let userId: string;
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
      .send({ name: 'Empresa Teste Usuário', planId });
    companyId = companyRes.body.id;
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('deve criar um usuário', async () => {
    const res = await request(app)
      .post('/users')
      .set('Authorization', `Bearer demo-token`)
        .send({ name: 'Usuário Teste', email: 'usuario@teste.com', password: '123456', role: 'EMPLOYEE', companyId });
    expect(res.status).toBe(201);
    expect(res.body.name).toBe('Usuário Teste');
    userId = res.body.id;
  });

  it('deve buscar um usuário', async () => {
    const res = await request(app)
      .get(`/users/${userId}`)
      .set('Authorization', `Bearer demo-token`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(userId);
  });

  it('deve atualizar um usuário', async () => {
    const res = await request(app)
      .put(`/users/${userId}`)
      .set('Authorization', `Bearer demo-token`)
      .send({ name: 'Usuário Atualizado' });
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Usuário Atualizado');
  });

  it('deve deletar um usuário', async () => {
    const res = await request(app)
      .delete(`/users/${userId}`)
      .set('Authorization', `Bearer demo-token`);
    expect(res.status).toBe(204);
  });
});
