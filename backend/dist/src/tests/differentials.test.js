"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
describe('Diferenciais API', () => {
    const token = 'demo-token';
    let companyId = '';
    let planId = '';
    beforeAll(async () => {
        // Busca planId do plano Basic
        const plansRes = await (0, supertest_1.default)(app_1.default)
            .get('/plans')
            .set('Authorization', `Bearer ${token}`);
        let basicPlan = null;
        if (Array.isArray(plansRes.body)) {
            basicPlan = plansRes.body.find(function (p) { return p.name === 'Basic'; });
        }
        else if (typeof plansRes.body === 'object' && plansRes.body !== null) {
            basicPlan = Object.values(plansRes.body).find(function (p) { return p.name === 'Basic'; });
        }
        planId = basicPlan === null || basicPlan === void 0 ? void 0 : basicPlan.id;
        if (!planId)
            throw new Error('Plano Basic não encontrado no banco.');
        // Cria empresa de teste
        const res = await (0, supertest_1.default)(app_1.default)
            .post('/companies')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'Empresa Diff', planId });
        companyId = res.body.id;
    });
    it('registra e lista webhooks', async () => {
        await (0, supertest_1.default)(app_1.default)
            .post('/differentials/webhooks/register')
            .set('Authorization', `Bearer ${token}`)
            .send({ url: 'http://localhost/webhook', event: 'user.created', companyId });
        // Aguarda propagação no banco (Neon pode ser eventual)
        await new Promise(r => setTimeout(r, 600));
        const res = await (0, supertest_1.default)(app_1.default)
            .get(`/differentials/webhooks?companyId=${companyId}`)
            .set('Authorization', `Bearer ${token}`);
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBeGreaterThan(0);
    });
    it('gera relatório de usuários', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .get('/differentials/reports/user-count')
            .set('Authorization', `Bearer ${token}`);
        expect(res.body).toHaveProperty('count');
    });
    it('consulta auditoria', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .get('/differentials/audit')
            .set('Authorization', `Bearer ${token}`);
        expect(Array.isArray(res.body)).toBe(true);
    });
    it('consulta analytics', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .get('/differentials/analytics/logins')
            .set('Authorization', `Bearer ${token}`);
        expect(res.body).toHaveProperty('count');
    });
    it('envia notificação simulada', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .post('/differentials/notifications/send')
            .set('Authorization', `Bearer ${token}`)
            .send({ userId: 'demo', companyId, type: 'INAPP', message: 'Teste' });
        expect(res.body).toHaveProperty('message');
    });
    it('exporta usuários', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .get('/differentials/export/users')
            .set('Authorization', `Bearer ${token}`);
        expect(res.headers['content-type']).toContain('application/json');
        expect(res.text).toContain('[');
    });
});
