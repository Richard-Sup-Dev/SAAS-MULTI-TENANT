// Teste básico de saúde do backend e conexão com o banco
import request from 'supertest';
import app from '../src/app';

describe('Healthcheck', () => {
  it('deve responder 200 na rota /health', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});
