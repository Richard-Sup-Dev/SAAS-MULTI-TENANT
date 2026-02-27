"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
const prisma_1 = require("../prisma");
const cleanDb_1 = require("./cleanDb");
describe('Empresa API', () => {
    const token = 'demo-token';
    let empresaId;
    let planId;
    let adminEmail;
    let adminPassword;
    beforeAll(async () => {
        await (0, cleanDb_1.cleanDatabase)();
        // Busca planId do plano "Basic" diretamente no banco
        const basicPlan = await prisma_1.prisma.plan.findFirst({ where: { name: 'Basic' } });
        if (!basicPlan)
            throw new Error('Plano Basic não encontrado no banco. Rode o seed antes de testar.');
        planId = basicPlan.id;
        // Cria empresa de teste
        const uniqueName = `Empresa Teste CRUD ${Date.now()}`;
        const res = await (0, supertest_1.default)(app_1.default)
            .post('/companies')
            .send({ name: uniqueName, planId });
        empresaId = res.body.id;
        // Cria ADMIN para a empresa criada
        adminEmail = `admin_${Date.now()}@empresa.com`;
        adminPassword = 'admin123';
        await (0, supertest_1.default)(app_1.default)
            .post('/users')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'AdminTest', email: adminEmail, password: adminPassword, role: 'ADMIN', companyId: empresaId });
    });
    it('deve criar uma empresa', async () => {
        const uniqueName = `Empresa Teste CRUD ${Date.now()}-nova`;
        const res = await (0, supertest_1.default)(app_1.default)
            .post('/companies')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: uniqueName, planId });
        expect(res.status).toBe(201);
        expect(res.body.name).toBe(uniqueName);
    });
    it('deve buscar uma empresa', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .get(`/companies/${empresaId}`)
            .set('Authorization', `Bearer ${token}`);
        expect(res.status).toBe(200);
        expect(res.body.id).toBe(empresaId);
    });
    it('deve atualizar uma empresa', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .put(`/companies/${empresaId}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'Empresa Atualizada CRUD' });
        expect(res.status).toBe(200);
        expect(res.body.name).toBe('Empresa Atualizada CRUD');
    });
    it('deve deletar uma empresa', async () => {
        // Garante que todos os usuários da empresa sejam removidos diretamente via Prisma
        await prisma_1.prisma.task.deleteMany({ where: { companyId: empresaId } });
        await prisma_1.prisma.client.deleteMany({ where: { companyId: empresaId } });
        await prisma_1.prisma.user.deleteMany({ where: { companyId: empresaId } });
        await prisma_1.prisma.log.deleteMany({ where: { companyId: empresaId } });
        const res = await (0, supertest_1.default)(app_1.default)
            .delete(`/companies/${empresaId}`)
            .set('Authorization', `Bearer ${token}`);
        expect(res.status).toBe(204);
    });
});
