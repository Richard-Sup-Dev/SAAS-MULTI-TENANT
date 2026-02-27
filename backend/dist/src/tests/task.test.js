"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
describe('Tarefa API', () => {
    let token;
    let taskId;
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
            .send({ name: 'Empresa Teste Tarefa', planId });
        companyId = companyRes.body.id;
    });
    it('deve criar uma tarefa', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .post('/tasks')
            .set('Authorization', `Bearer demo-token`)
            .send({ title: 'Tarefa Teste', description: 'Descrição', status: 'PENDING', companyId });
        expect(res.status).toBe(201);
        expect(res.body.title).toBe('Tarefa Teste');
        taskId = res.body.id;
    });
    it('deve buscar uma tarefa', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .get(`/tasks/${taskId}`)
            .set('Authorization', `Bearer demo-token`);
        expect(res.status).toBe(200);
        expect(res.body.id).toBe(taskId);
    });
    it('deve atualizar uma tarefa', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .put(`/tasks/${taskId}`)
            .set('Authorization', `Bearer demo-token`)
            .send({ title: 'Tarefa Atualizada' });
        expect(res.status).toBe(200);
        expect(res.body.title).toBe('Tarefa Atualizada');
    });
    it('deve deletar uma tarefa', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .delete(`/tasks/${taskId}`)
            .set('Authorization', `Bearer demo-token`);
        expect(res.status).toBe(204);
    });
});
