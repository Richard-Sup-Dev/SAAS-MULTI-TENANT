"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
const cleanDb_1 = require("./cleanDb");
describe('Isolamento Multi-Tenant', () => {
    let tokenA, tokenB;
    let empresaAId, empresaBId;
    let clienteAId, clienteBId;
    beforeAll(async () => {
        await (0, cleanDb_1.cleanDatabase)();
        // Cria plano e empresa para admin global
        const planRes = await (0, supertest_1.default)(app_1.default)
            .get('/plans')
            .set('Authorization', 'Bearer demo-token');
        const plans = Array.isArray(planRes.body) ? planRes.body : Object.values(planRes.body);
        const planId = plans[0].id;
        const empresaAdminRes = await (0, supertest_1.default)(app_1.default)
            .post('/companies')
            .set('Authorization', 'Bearer demo-token')
            .send({ name: 'Empresa Admin', planId });
        const empresaAdminId = empresaAdminRes.body.id;
        await (0, supertest_1.default)(app_1.default)
            .post('/users')
            .set('Authorization', 'Bearer demo-token')
            .send({ name: 'AdminGlobal', email: 'admin@empresa.com', password: 'admin123', role: 'ADMIN', companyId: empresaAdminId });
        // Cria empresa A
        const resA = await (0, supertest_1.default)(app_1.default)
            .post('/companies')
            .set('Authorization', 'Bearer demo-token')
            .send({ name: 'Empresa A ' + Date.now(), planId });
        empresaAId = resA.body.id;
        // Cria usuário ADMIN para empresa A
        await (0, supertest_1.default)(app_1.default)
            .post('/users')
            .set('Authorization', 'Bearer demo-token')
            .send({ name: 'AdminA', email: 'adminA@empresa.com', password: 'adminA123', role: 'ADMIN', companyId: empresaAId });
        // Login empresa A
        const loginA = await (0, supertest_1.default)(app_1.default)
            .post('/auth/login')
            .send({ email: 'adminA@empresa.com', password: 'adminA123' });
        tokenA = loginA.body.token;
        // Cria empresa B
        const resB = await (0, supertest_1.default)(app_1.default)
            .post('/companies')
            .set('Authorization', 'Bearer demo-token')
            .send({ name: 'Empresa B ' + Date.now(), planId });
        empresaBId = resB.body.id;
        // Cria usuário ADMIN para empresa B
        await (0, supertest_1.default)(app_1.default)
            .post('/users')
            .set('Authorization', 'Bearer demo-token')
            .send({ name: 'AdminB', email: 'adminB@empresa.com', password: 'adminB123', role: 'ADMIN', companyId: empresaBId });
        // Login empresa B
        const loginB = await (0, supertest_1.default)(app_1.default)
            .post('/auth/login')
            .send({ email: 'adminB@empresa.com', password: 'adminB123' });
        tokenB = loginB.body.token;
    });
    it('empresa A só vê seus clientes', async () => {
        // Cria cliente para empresa A
        const res = await (0, supertest_1.default)(app_1.default)
            .post('/clients')
            .set('Authorization', `Bearer ${tokenA}`)
            .send({ name: 'ClienteA', companyId: empresaAId });
        clienteAId = res.body.id;
        // Cria cliente para empresa B
        await (0, supertest_1.default)(app_1.default)
            .post('/clients')
            .set('Authorization', `Bearer ${tokenB}`)
            .send({ name: 'ClienteB', companyId: empresaBId });
        // Empresa A busca clientes
        const listaA = await (0, supertest_1.default)(app_1.default)
            .get(`/clients?companyId=${empresaAId}`)
            .set('Authorization', `Bearer ${tokenA}`);
        expect(listaA.status).toBe(200);
        expect(Array.isArray(listaA.body)).toBe(true);
        expect(listaA.body.some((c) => c.id === clienteAId)).toBe(true);
        expect(listaA.body.some((c) => c.name === 'ClienteB')).toBe(false);
    });
    it('empresa A só vê suas tarefas', async () => {
        // Cria tarefa para empresa A
        const res = await (0, supertest_1.default)(app_1.default)
            .post('/tasks')
            .set('Authorization', `Bearer ${tokenA}`)
            .send({ title: 'TarefaA', companyId: empresaAId });
        const tarefaAId = res.body.id;
        // Cria tarefa para empresa B
        await (0, supertest_1.default)(app_1.default)
            .post('/tasks')
            .set('Authorization', `Bearer ${tokenB}`)
            .send({ title: 'TarefaB', companyId: empresaBId });
        // Empresa A busca tarefas
        const listaA = await (0, supertest_1.default)(app_1.default)
            .get(`/tasks?companyId=${empresaAId}`)
            .set('Authorization', `Bearer ${tokenA}`);
        expect(listaA.status).toBe(200);
        expect(Array.isArray(listaA.body)).toBe(true);
        expect(listaA.body.some((t) => t.id === tarefaAId)).toBe(true);
        expect(listaA.body.some((t) => t.title === 'TarefaB')).toBe(false);
    });
    it('empresa A só vê seus usuários', async () => {
        // Cria usuário EMPLOYEE para empresa A
        const res = await (0, supertest_1.default)(app_1.default)
            .post('/users')
            .set('Authorization', `Bearer ${tokenA}`)
            .send({ name: 'EmployeeA', email: 'employeeA@empresa.com', password: 'empA123', role: 'EMPLOYEE', companyId: empresaAId });
        const userAId = res.body.id;
        // Cria usuário EMPLOYEE para empresa B
        await (0, supertest_1.default)(app_1.default)
            .post('/users')
            .set('Authorization', `Bearer ${tokenB}`)
            .send({ name: 'EmployeeB', email: 'employeeB@empresa.com', password: 'empB123', role: 'EMPLOYEE', companyId: empresaBId });
        // Empresa A busca usuários
        const listaA = await (0, supertest_1.default)(app_1.default)
            .get(`/users?companyId=${empresaAId}`)
            .set('Authorization', `Bearer ${tokenA}`);
        expect(listaA.status).toBe(200);
        expect(Array.isArray(listaA.body)).toBe(true);
        expect(listaA.body.some((u) => u.id === userAId)).toBe(true);
        expect(listaA.body.some((u) => u.name === 'EmployeeB')).toBe(false);
    });
    // Funções auxiliares
    async function getAdminToken() {
        const login = await (0, supertest_1.default)(app_1.default)
            .post('/auth/login')
            .send({ email: 'admin@empresa.com', password: 'admin123' });
        return login.body.token;
    }
    async function getPlanId() {
        const login = await (0, supertest_1.default)(app_1.default)
            .post('/auth/login')
            .send({ email: 'admin@empresa.com', password: 'admin123' });
        const token = login.body.token;
        const res = await (0, supertest_1.default)(app_1.default)
            .get('/plans')
            .set('Authorization', `Bearer ${token}`);
        const plans = Array.isArray(res.body) ? res.body : Object.values(res.body);
        return plans[0].id;
    }
});
