import { Request, Response, NextFunction } from 'express';

export function tenantIsolation(req: Request, res: Response, next: NextFunction) {
  // Permite criar uma empresa mesmo que ainda não exista companyId
  if (
    req.method === 'POST' &&
    req.path === '/companies'
  ) {
    return next();
  }
  if (!req.user?.companyId) {
    return res.status(403).json({ error: 'Acesso negado: empresa não identificada.' });
  }
  next();
}
