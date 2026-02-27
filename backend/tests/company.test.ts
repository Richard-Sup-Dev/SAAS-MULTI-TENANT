import request from 'supertest';
import app from '../src/app';

// Força uso do demo-token para todos os requests
const DEMO_TOKEN = 'demo-token';

// Utilitário para obter o id do plano seedado
async function getBasicPlanId(token: string) {
  const res = await request(app)
    .get('/plans')
    .set('Authorization', `Bearer ${token}`);
  const plans = Array.isArray(res.body) ? res.body : Object.values(res.body);
  const plan = plans.find((p: any) => p.name === 'Basic');
  return plan?.id;
}


describe('Company CRUD', () => {
  let token = DEMO_TOKEN;
  let companyId = '';
  let planId = '';

  beforeAll(async () => {
    // Busca plano usando demo-token
    planId = await getBasicPlanId(token);
  });

  it('deve criar uma empresa', async () => {
    const res = await request(app)
      .post('/companies')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Empresa Teste 2', planId });
    expect(res.status).toBe(201);
    companyId = res.body.id;
  });

  it('deve buscar empresa por id', async () => {
    const res = await request(app)
      .get(`/companies/${companyId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(companyId);
  });
});
