"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
describe('Usuário API', () => {
    let token;
    let userId;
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
            .send({ name: 'Empresa Teste Usuário', planId });
        companyId = companyRes.body.id;
    });
    it('deve criar um usuário', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .post('/users')
            .set('Authorization', `Bearer demo-token`)
            .send({ name: 'Usuário Teste', email: 'usuario@teste.com', password: '123456', role: 'EMPLOYEE', companyId });
        expect(res.status).toBe(201);
        expect(res.body.name).toBe('Usuário Teste');
        userId = res.body.id;
    });
    it('deve buscar um usuário', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .get(`/users/${userId}`)
            .set('Authorization', `Bearer demo-token`);
        expect(res.status).toBe(200);
        expect(res.body.id).toBe(userId);
    });
    it('deve atualizar um usuário', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .put(`/users/${userId}`)
            .set('Authorization', `Bearer demo-token`)
            .send({ name: 'Usuário Atualizado' });
        expect(res.status).toBe(200);
        expect(res.body.name).toBe('Usuário Atualizado');
    });
    it('deve deletar um usuário', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .delete(`/users/${userId}`)
            .set('Authorization', `Bearer demo-token`);
        expect(res.status).toBe(204);
    });
});
