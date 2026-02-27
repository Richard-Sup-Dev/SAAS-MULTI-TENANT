import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cors from 'cors';

export function securityMiddlewares() {
  // Helmet para headers de segurança
  const helmetMw = helmet();

  // Rate limiting
  const limiter = rateLimit({
    windowMs: (parseInt(process.env.RATE_LIMIT_WINDOW || '15', 10) * 60 * 1000), // minutos
    max: parseInt(process.env.RATE_LIMIT_MAX || '100', 10),
    standardHeaders: true,
    legacyHeaders: false,
  });

  // CORS restrito
  const allowedOrigins = [
    'http://localhost:3000',
    'http://localhost:3001',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:3001'
  ];
  const corsMw = cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  });

  return [helmetMw, limiter, corsMw];
}
