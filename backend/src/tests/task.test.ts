
import { prisma } from '../prisma';
import request from 'supertest';
import app from '../app';
import { cleanDatabase } from './cleanDb';

describe('Tarefa API', () => {
  let token: string;
    let taskId: string;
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
      .send({ name: 'Empresa Teste Tarefa', planId });
    companyId = companyRes.body.id;
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('deve criar uma tarefa', async () => {
    const res = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer demo-token`)
        .send({ title: 'Tarefa Teste', description: 'Descrição', status: 'PENDING', companyId });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe('Tarefa Teste');
    taskId = res.body.id;
  });

  it('deve buscar uma tarefa', async () => {
    const res = await request(app)
      .get(`/tasks/${taskId}`)
      .set('Authorization', `Bearer demo-token`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(taskId);
  });

  it('deve atualizar uma tarefa', async () => {
    const res = await request(app)
      .put(`/tasks/${taskId}`)
      .set('Authorization', `Bearer demo-token`)
      .send({ title: 'Tarefa Atualizada' });
    expect(res.status).toBe(200);
    expect(res.body.title).toBe('Tarefa Atualizada');
  });

  it('deve deletar uma tarefa', async () => {
    const res = await request(app)
      .delete(`/tasks/${taskId}`)
      .set('Authorization', `Bearer demo-token`);
    expect(res.status).toBe(204);
  });
});
