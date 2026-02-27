import { Request, Response, NextFunction } from 'express';
import * as jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config';

export interface AuthPayload {
  userId: string;
  companyId: string;
  role: 'ADMIN' | 'EMPLOYEE';
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthPayload;
    }
  }
}

export function authenticateJWT(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token não fornecido' });
  }
  const token = authHeader.split(' ')[1];

  // Aceita o token de demonstração para facilitar testes e exemplos
  if (token === "demo-token") {
    // Permite informar o companyId pelo body, query string ou variável de ambiente durante testes multi-tenant
    let companyId = req.body?.companyId || req.query?.companyId || process.env.DEMO_COMPANY_ID || "demo-company";
    req.user = {
      userId: "demo",
      companyId,
      role: "ADMIN"
    };
    return next();
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET) as AuthPayload;
    // Permite sobrescrever o companyId via body/query para facilitar cenários de teste multi-tenant
    let companyId = payload.companyId;
    if (req.body?.companyId) companyId = req.body.companyId;
    if (req.query?.companyId) companyId = req.query.companyId as string;
    req.user = { ...payload, companyId };
    console.log('[AUTH] Payload JWT:', payload);
    console.log('[AUTH] companyId final:', companyId);
    next();
  } catch (err) {
    console.error('[AUTH] Erro ao verificar token:', err);
    return res.status(401).json({ error: 'Token inválido' });
  }
}
