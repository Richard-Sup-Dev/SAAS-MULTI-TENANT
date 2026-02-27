"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
describe('Plano API', () => {
    let token;
    let planId;
    beforeAll(async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .post('/auth/login')
            .send({ email: 'admin@empresa.com', password: 'admin123' });
        token = res.body.token;
    });
    it('deve criar um plano', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .post('/plans')
            .set('Authorization', `Bearer demo-token`)
            .send({ name: 'Plano Teste', description: 'Descrição do plano' });
        expect(res.status).toBe(201);
        expect(res.body.name).toBe('Plano Teste');
        planId = res.body.id;
    });
    it('deve buscar um plano', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .get(`/plans/${planId}`)
            .set('Authorization', `Bearer demo-token`);
        expect(res.status).toBe(200);
        expect(res.body.id).toBe(planId);
    });
    it('deve atualizar um plano', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .put(`/plans/${planId}`)
            .set('Authorization', `Bearer demo-token`)
            .send({ name: 'Plano Atualizado' });
        expect(res.status).toBe(200);
        expect(res.body.name).toBe('Plano Atualizado');
    });
    it('deve deletar um plano', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .delete(`/plans/${planId}`)
            .set('Authorization', `Bearer demo-token`);
        expect(res.status).toBe(204);
    });
});
