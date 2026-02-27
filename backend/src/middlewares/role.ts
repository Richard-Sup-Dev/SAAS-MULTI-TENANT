import { Request, Response, NextFunction } from 'express';

export function requireRole(role: 'ADMIN' | 'EMPLOYEE') {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || req.user.role !== role) {
      return res.status(403).json({ error: 'Acesso negado: permissão insuficiente.' });
    }
    next();
  };
}
