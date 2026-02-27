import { Request, Response, NextFunction } from 'express';
import { prisma } from '../prisma';

// Middleware para limitar recursos por plano
export function planLimit(resource: 'users' | 'clients' | 'tasks') {
  return async (req: Request, res: Response, next: NextFunction) => {
    const companyId = req.user?.companyId;
    if (!companyId) return res.status(403).json({ error: 'Empresa não identificada.' });
    const company = await prisma.company.findUnique({ where: { id: companyId }, include: { plan: true } });
    if (!company || !company.plan) return res.status(403).json({ error: 'Plano não encontrado.' });
    // Exemplo de limites por plano (pode ser dinâmico do banco)
    const limits: Record<string, Record<string, number>> = {
      'Basic': { users: 5, clients: 50, tasks: 100 },
      'Pro': { users: 20, clients: 500, tasks: 1000 },
      'Enterprise': { users: 100, clients: 5000, tasks: 10000 },
    };
    const planLimits = limits[company.plan.name] || limits['Basic'];
    let count = 0;
    if (resource === 'users') count = await prisma.user.count({ where: { companyId } });
    if (resource === 'clients') count = await prisma.client.count({ where: { companyId } });
    if (resource === 'tasks') count = await prisma.task.count({ where: { companyId } });
    if (count >= planLimits[resource]) {
      return res.status(403).json({ error: `Limite de ${resource} atingido para o plano ${company.plan.name}.` });
    }
    next();
  };
}
