import request from 'supertest';
import app from '../app';

describe('Log API', () => {
  let token: string;

  beforeAll(async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({ email: 'admin@empresa.com', password: 'admin123' });
    token = res.body.token;
  });

  it('deve listar logs da empresa', async () => {
    const res = await request(app)
      .get('/logs')
      .set('Authorization', `Bearer demo-token`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
