import request from 'supertest';
import app from '../app';

describe('Plano API', () => {
  let token: string;
  let planId: string;

  beforeAll(async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({ email: 'admin@empresa.com', password: 'admin123' });
    token = res.body.token;
  });

  it('deve criar um plano', async () => {
    const res = await request(app)
      .post('/plans')
      .set('Authorization', `Bearer demo-token`)
      .send({ name: 'Plano Teste', description: 'Descrição do plano' });
    expect(res.status).toBe(201);
    expect(res.body.name).toBe('Plano Teste');
    planId = res.body.id;
  });

  it('deve buscar um plano', async () => {
    const res = await request(app)
      .get(`/plans/${planId}`)
      .set('Authorization', `Bearer demo-token`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(planId);
  });

  it('deve atualizar um plano', async () => {
    const res = await request(app)
      .put(`/plans/${planId}`)
      .set('Authorization', `Bearer demo-token`)
      .send({ name: 'Plano Atualizado' });
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Plano Atualizado');
  });

  it('deve deletar um plano', async () => {
    const res = await request(app)
      .delete(`/plans/${planId}`)
      .set('Authorization', `Bearer demo-token`);
    expect(res.status).toBe(204);
  });
});
