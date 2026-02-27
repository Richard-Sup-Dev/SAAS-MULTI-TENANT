"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const logger_1 = require("./utils/logger");
const security_1 = require("./middlewares/security");
const auth_1 = require("./middlewares/auth");
const tenant_1 = require("./middlewares/tenant");
const auth_2 = __importDefault(require("./routes/auth"));
const company_1 = __importDefault(require("./routes/company"));
const user_1 = __importDefault(require("./routes/user"));
const client_1 = __importDefault(require("./routes/client"));
const task_1 = __importDefault(require("./routes/task"));
const dashboard_1 = __importDefault(require("./routes/dashboard"));
const plan_1 = __importDefault(require("./routes/plan"));
const log_1 = __importDefault(require("./routes/log"));
const differentials_1 = __importDefault(require("./routes/differentials"));
const health_1 = __importDefault(require("./routes/health"));
const app = (0, express_1.default)();
// app.use(csrfProtection); // Desabilitado temporariamente para testes locais
// app.use(csrfProtection); // CSRF desabilitado para testes locais
app.use(logger_1.logRequest);
// Middlewares de segurança (helmet, rate limit, CORS restrito)
(0, security_1.securityMiddlewares)().forEach(mw => app.use(mw));
app.use(express_1.default.json());
// Rotas públicas de healthcheck centralizadas
app.use('/health', health_1.default);
// Rotas públicas
app.use('/auth', auth_2.default);
// Middlewares globais de autenticação e tenant
app.use(auth_1.authenticateJWT);
app.use(tenant_1.tenantIsolation);
app.use('/companies', company_1.default);
app.use('/users', user_1.default);
app.use('/clients', client_1.default);
app.use('/tasks', task_1.default);
app.use('/dashboard', dashboard_1.default);
app.use('/plans', plan_1.default);
app.use('/logs', log_1.default);
app.use('/differentials', differentials_1.default);
exports.default = app;
