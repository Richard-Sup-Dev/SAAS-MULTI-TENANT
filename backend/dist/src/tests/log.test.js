"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
describe('Log API', () => {
    let token;
    beforeAll(async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .post('/auth/login')
            .send({ email: 'admin@empresa.com', password: 'admin123' });
        token = res.body.token;
    });
    it('deve listar logs da empresa', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .get('/logs')
            .set('Authorization', `Bearer demo-token`);
        expect(res.status).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });
});
