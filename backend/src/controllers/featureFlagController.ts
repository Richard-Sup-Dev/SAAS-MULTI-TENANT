import { Request, Response } from 'express';
import { prisma } from '../prisma';

export const featureFlagController = {
  get: async (req: Request, res: Response) => {
    const companyId = req.user?.companyId;
    if (!companyId) return res.status(403).json({ error: 'Empresa não identificada' });
    const company = await prisma.company.findUnique({ where: { id: companyId }, include: { plan: true } });
    if (!company) return res.status(404).json({ error: 'Empresa não encontrada' });
    res.json({ features: company.plan.features || {} });
  },
  update: async (req: Request, res: Response) => {
    // Apenas SUPERADMIN pode alterar features de planos
    if (req.user?.role !== 'SUPERADMIN') return res.status(403).json({ error: 'Acesso negado' });
    const { planId, features } = req.body;
    if (!planId || !features) return res.status(400).json({ error: 'Campos obrigatórios.' });
    const plan = await prisma.plan.update({ where: { id: planId }, data: { features } });
    res.json({ features: plan.features });
  }
};
