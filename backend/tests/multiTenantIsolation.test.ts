import request from 'supertest';
import app from '../src/app';

describe('Multi-tenant isolation', () => {
  it('não deve permitir acesso de um tenant aos dados de outro', async () => {
    // Simule dois tokens de empresas diferentes
    // const tokenA = await getTokenForCompanyA();
    // const tokenB = await getTokenForCompanyB();
    // Crie um cliente na empresa A
    // const client = await createClient(tokenA);
    // Tente buscar o cliente usando o tokenB
    // const res = await request(app)
    //   .get(`/clients/${client.id}`)
    //   .set('Authorization', `Bearer ${tokenB}`);
    // expect(res.status).toBe(404);
  });
});
