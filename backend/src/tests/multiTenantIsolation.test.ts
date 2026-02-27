import { prisma } from '../prisma';
import request from 'supertest';
import app from '../app';
import { cleanDatabase } from './cleanDb';

describe('Isolamento Multi-Tenant', () => {
  let tokenA: string, tokenB: string;
  let empresaAId: string, empresaBId: string;
  let clienteAId: string, clienteBId: string;

  beforeAll(async () => {
    await cleanDatabase();
    // Busca plano Basic diretamente do banco
    const basicPlan = await prisma.plan.findFirst({ where: { name: 'Basic' } });
    if (!basicPlan) throw new Error('Plano Basic não encontrado. Rode o seed antes de testar.');
    const planId = basicPlan.id;
    const empresaAdminRes = await request(app)
      .post('/companies')
      .set('Authorization', 'Bearer demo-token')
      .send({ name: 'Empresa Admin', planId });
    const empresaAdminId = empresaAdminRes.body.id;
    await request(app)
      .post('/users')
      .set('Authorization', 'Bearer demo-token')
      .send({ name: 'AdminGlobal', email: 'admin@empresa.com', password: 'admin123', role: 'ADMIN', companyId: empresaAdminId });

    // Cria empresa A
    const resA = await request(app)
      .post('/companies')
      .set('Authorization', 'Bearer demo-token')
      .send({ name: 'Empresa A ' + Date.now(), planId });
    empresaAId = resA.body.id;
    // Cria usuário ADMIN para empresa A
    await request(app)
      .post('/users')
      .set('Authorization', 'Bearer demo-token')
      .send({ name: 'AdminA', email: 'adminA@empresa.com', password: 'adminA123', role: 'ADMIN', companyId: empresaAId });
    // Login empresa A
    const loginA = await request(app)
      .post('/auth/login')
      .send({ email: 'adminA@empresa.com', password: 'adminA123' });
    tokenA = loginA.body.token;

    // Cria empresa B
    const resB = await request(app)
      .post('/companies')
      .set('Authorization', 'Bearer demo-token')
      .send({ name: 'Empresa B ' + Date.now(), planId });
    empresaBId = resB.body.id;
    // Cria usuário ADMIN para empresa B
    await request(app)
      .post('/users')
      .set('Authorization', 'Bearer demo-token')
      .send({ name: 'AdminB', email: 'adminB@empresa.com', password: 'adminB123', role: 'ADMIN', companyId: empresaBId });
    // Login empresa B
    const loginB = await request(app)
      .post('/auth/login')
      .send({ email: 'adminB@empresa.com', password: 'adminB123' });
    tokenB = loginB.body.token;
  });

  it('empresa A só vê seus clientes', async () => {
    // Cria cliente para empresa A
    const res = await request(app)
      .post('/clients')
      .set('Authorization', `Bearer ${tokenA}`)
      .send({ name: 'ClienteA', companyId: empresaAId });
    clienteAId = res.body.id;
    // Cria cliente para empresa B
    await request(app)
      .post('/clients')
      .set('Authorization', `Bearer ${tokenB}`)
      .send({ name: 'ClienteB', companyId: empresaBId });
    // Empresa A busca clientes
    const listaA = await request(app)
      .get(`/clients?companyId=${empresaAId}`)
      .set('Authorization', `Bearer ${tokenA}`);
    expect(listaA.status).toBe(200);
    expect(Array.isArray(listaA.body)).toBe(true);
    expect(listaA.body.some((c: any) => c.id === clienteAId)).toBe(true);
    expect(listaA.body.some((c: any) => c.name === 'ClienteB')).toBe(false);
  });

  it('empresa A só vê suas tarefas', async () => {
    // Cria tarefa para empresa A
    const res = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${tokenA}`)
      .send({ title: 'TarefaA', companyId: empresaAId });
    const tarefaAId = res.body.id;
    // Cria tarefa para empresa B
    await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${tokenB}`)
      .send({ title: 'TarefaB', companyId: empresaBId });
    // Empresa A busca tarefas
    const listaA = await request(app)
      .get(`/tasks?companyId=${empresaAId}`)
      .set('Authorization', `Bearer ${tokenA}`);
    expect(listaA.status).toBe(200);
    expect(Array.isArray(listaA.body)).toBe(true);
    expect(listaA.body.some((t: any) => t.id === tarefaAId)).toBe(true);
    expect(listaA.body.some((t: any) => t.title === 'TarefaB')).toBe(false);
  });

  it('empresa A só vê seus usuários', async () => {
    // Cria usuário EMPLOYEE para empresa A
    const res = await request(app)
      .post('/users')
      .set('Authorization', `Bearer ${tokenA}`)
      .send({ name: 'EmployeeA', email: 'employeeA@empresa.com', password: 'empA123', role: 'EMPLOYEE', companyId: empresaAId });
    const userAId = res.body.id;
    // Cria usuário EMPLOYEE para empresa B
    await request(app)
      .post('/users')
      .set('Authorization', `Bearer ${tokenB}`)
      .send({ name: 'EmployeeB', email: 'employeeB@empresa.com', password: 'empB123', role: 'EMPLOYEE', companyId: empresaBId });
    // Empresa A busca usuários
    const listaA = await request(app)
      .get(`/users?companyId=${empresaAId}`)
      .set('Authorization', `Bearer ${tokenA}`);
    expect(listaA.status).toBe(200);
    expect(Array.isArray(listaA.body)).toBe(true);
    expect(listaA.body.some((u: any) => u.id === userAId)).toBe(true);
    expect(listaA.body.some((u: any) => u.name === 'EmployeeB')).toBe(false);
  });

  // Funções auxiliares
  async function getAdminToken() {
    const login = await request(app)
      .post('/auth/login')
      .send({ email: 'admin@empresa.com', password: 'admin123' });
    return login.body.token;
  }
  async function getPlanId() {
    const login = await request(app)
      .post('/auth/login')
      .send({ email: 'admin@empresa.com', password: 'admin123' });
    const token = login.body.token;
    const res = await request(app)
      .get('/plans')
      .set('Authorization', `Bearer ${token}`);
    const plans = Array.isArray(res.body) ? res.body : Object.values(res.body);
    return plans[0].id;
  }
});
