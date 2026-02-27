import exportRoutes from './routes/export';
app.use('/export', exportRoutes);
import featureFlagRoutes from './routes/featureFlag';
app.use('/feature-flag', featureFlagRoutes);

import 'dotenv/config';
import express from 'express';
import { csrfProtection } from './middlewares/csrf';
import { logRequest } from './utils/logger';
import cors from 'cors';
import { securityMiddlewares } from './middlewares/security';
import { authenticateJWT } from './middlewares/auth';
import { tenantIsolation } from './middlewares/tenant';
import { apiLimiter } from './middlewares/rateLimit';

import authRoutes from './routes/auth';
import companyRoutes from './routes/company';
import userRoutes from './routes/user';
import clientRoutes from './routes/client';
import taskRoutes from './routes/task';
import dashboardRoutes from './routes/dashboard';
import planRoutes from './routes/plan';
import logRoutes from './routes/log';
import adminRoutes from './routes/admin';
import { swaggerRouter } from './swagger';
import { monitoringRouter, httpRequestDurationMicroseconds } from './monitoring';
// Middleware para Prometheus metrics
app.use((req, res, next) => {
	const start = Date.now();
	res.on('finish', () => {
		const duration = Date.now() - start;
		httpRequestDurationMicroseconds
			.labels(req.method, req.route?.path || req.path, res.statusCode)
			.observe(duration);
	});
	next();
});

// Endpoint Prometheus
app.use('/metrics', monitoringRouter);
import { auditSensitiveAction } from './middlewares/audit';
import differentialsRoutes from './routes/differentials';
import whiteLabelRoutes from './routes/whiteLabel';
app.use('/white-label', whiteLabelRoutes);
import publicApiRoutes from './routes/publicApi';
// API pública documentada
app.use('/public', publicApiRoutes);
import healthRoutes from './routes/health';




const app = express();
// Aplica rate limiting global
app.use(apiLimiter);

// CORS restrito para produção
const allowedOrigins = [
	'http://localhost:3000',
	'https://seu-dominio.com', // ajuste para seu domínio real
// Documentação Swagger
app.use('/docs', swaggerRouter);
];
app.use(cors({
	origin: (origin, callback) => {
		if (!origin || allowedOrigins.includes(origin)) {
			callback(null, true);
		} else {
			callback(new Error('Not allowed by CORS'));
		}
	},
	credentials: true,
}));
// app.use(csrfProtection); // Desabilitado temporariamente para testes locais
// app.use(csrfProtection); // CSRF desabilitado para testes locais
app.use(logRequest);
// Middlewares de segurança (helmet, rate limit, CORS restrito)
securityMiddlewares().forEach(mw => app.use(mw));
app.use(express.json());


// Rotas públicas de healthcheck centralizadas
app.use('/health', healthRoutes);

// Rotas públicas
app.use('/auth', authRoutes);

// Middlewares globais de autenticação e tenant
app.use(authenticateJWT);
app.use(tenantIsolation);


// Middleware de auditoria sensível para rotas protegidas
app.use(auditSensitiveAction);
app.use('/companies', companyRoutes);
app.use('/users', userRoutes);
app.use('/clients', clientRoutes);
app.use('/tasks', taskRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/plans', planRoutes);
app.use('/logs', logRoutes);


app.use('/admin', adminRoutes);
app.use('/differentials', differentialsRoutes);

export default app;
