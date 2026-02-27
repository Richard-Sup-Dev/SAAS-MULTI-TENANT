"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
describe('Cliente API', () => {
    let token;
    let clientId;
    let companyId;
    beforeAll(async () => {
        // Cria empresa de teste com demo-token
        const planRes = await (0, supertest_1.default)(app_1.default)
            .get('/plans')
            .set('Authorization', `Bearer demo-token`);
        const plans = Array.isArray(planRes.body) ? planRes.body : Object.values(planRes.body);
        const planId = plans[0].id;
        const companyRes = await (0, supertest_1.default)(app_1.default)
            .post('/companies')
            .set('Authorization', `Bearer demo-token`)
            .send({ name: 'Empresa Teste Cliente', planId });
        companyId = companyRes.body.id;
    });
    it('deve criar um cliente', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .post('/clients')
            .set('Authorization', `Bearer demo-token`)
            .send({ name: 'Cliente Teste', email: 'cliente@teste.com', phone: '123456789', companyId });
        expect(res.status).toBe(201);
        expect(res.body.name).toBe('Cliente Teste');
        clientId = res.body.id;
    });
    it('deve buscar um cliente', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .get(`/clients/${clientId}`)
            .set('Authorization', `Bearer demo-token`);
        expect(res.status).toBe(200);
        expect(res.body.id).toBe(clientId);
    });
    it('deve atualizar um cliente', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .put(`/clients/${clientId}`)
            .set('Authorization', `Bearer demo-token`)
            .send({ name: 'Cliente Atualizado' });
        expect(res.status).toBe(200);
        expect(res.body.name).toBe('Cliente Atualizado');
    });
    it('deve deletar um cliente', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .delete(`/clients/${clientId}`)
            .set('Authorization', `Bearer demo-token`);
        expect(res.status).toBe(204);
    });
});
