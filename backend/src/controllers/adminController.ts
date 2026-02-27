import { Request, Response } from 'express';
import { prisma } from '../prisma';

export const adminController = {
  metrics: async (req: Request, res: Response) => {
    // Somente ADMIN global
    if (req.user?.role !== 'SUPERADMIN') return res.status(403).json({ error: 'Acesso negado' });
    const companies = await prisma.company.count();
    const users = await prisma.user.count();
    const plans = await prisma.plan.count();
    const active = await prisma.user.count({ where: { lastLogin: { not: null } } });
    res.json({ companies, users, plans, active });
  },
  billing: async (req: Request, res: Response) => {
    if (req.user?.role !== 'SUPERADMIN') return res.status(403).json({ error: 'Acesso negado' });
    // Exemplo: sumariza cobrança por empresa/plano
    const billing = await prisma.company.findMany({
      select: {
        id: true,
        name: true,
        plan: { select: { name: true, price: true } },
        users: { select: { id: true } },
      }
    });
    res.json(billing);
  }
};
