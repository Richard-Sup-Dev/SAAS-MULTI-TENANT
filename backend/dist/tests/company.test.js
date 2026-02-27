"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../src/app"));
// Força uso do demo-token para todos os requests
const DEMO_TOKEN = 'demo-token';
// Utilitário para obter o id do plano seedado
async function getBasicPlanId(token) {
    const res = await (0, supertest_1.default)(app_1.default)
        .get('/plans')
        .set('Authorization', `Bearer ${token}`);
    const plans = Array.isArray(res.body) ? res.body : Object.values(res.body);
    const plan = plans.find((p) => p.name === 'Basic');
    return plan === null || plan === void 0 ? void 0 : plan.id;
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
        const res = await (0, supertest_1.default)(app_1.default)
            .post('/companies')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'Empresa Teste 2', planId });
        expect(res.status).toBe(201);
        companyId = res.body.id;
    });
    it('deve buscar empresa por id', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .get(`/companies/${companyId}`)
            .set('Authorization', `Bearer ${token}`);
        expect(res.status).toBe(200);
        expect(res.body.id).toBe(companyId);
    });
});
