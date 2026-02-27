import { Request, Response, NextFunction } from 'express';

export function csrfProtection(req: Request, res: Response, next: NextFunction) {
  const token = req.headers['x-csrf-token'] || req.body?._csrf;
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
  if (!token || token !== process.env.CSRF_TOKEN) {
    return res.status(403).json({ error: 'CSRF token inválido' });
  }
  next();
}
