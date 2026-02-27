import request from 'supertest';
import app from '../src/app';

describe('Auth', () => {
  it('deve recusar login inválido', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({ email: 'fake@email.com', password: 'wrong' });
    expect(res.status).toBe(401);
  });
});
