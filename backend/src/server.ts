
import app from './app';


const PORT = process.env.PORT || 4000;


process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});


app.listen(PORT, () => {
  console.info(`[INFO] API SaaS rodando na porta ${PORT}`);
  // Log de variáveis de ambiente principais
  console.info(`[ENV] JWT_SECRET: ${process.env.JWT_SECRET ? '[definido]' : '[NÃO DEFINIDO]'}`);
  console.info(`[ENV] CORS_ORIGIN: ${process.env.CORS_ORIGIN || '[NÃO DEFINIDO]'}`);
  console.info(`[ENV] RATE_LIMIT_WINDOW: ${process.env.RATE_LIMIT_WINDOW || '[NÃO DEFINIDO]'}`);
  console.info(`[ENV] RATE_LIMIT_MAX: ${process.env.RATE_LIMIT_MAX || '[NÃO DEFINIDO]'}`);
  // Log de endpoints principais
  console.info('[ENDPOINTS] Inicializados:');
  [
    '/auth', '/companies', '/users', '/clients', '/tasks', '/dashboard', '/plans', '/logs', '/differentials', '/health', '/docs'
  ].forEach(route => console.info(`  - ${route}`));
});
