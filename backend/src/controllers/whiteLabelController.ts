import { Request, Response } from 'express';
import { prisma } from '../prisma';

export const whiteLabelController = {
  get: async (req: Request, res: Response) => {
    const companyId = req.user?.companyId;
    if (!companyId) return res.status(403).json({ error: 'Empresa não identificada' });
    const company = await prisma.company.findUnique({ where: { id: companyId } });
    if (!company) return res.status(404).json({ error: 'Empresa não encontrada' });
    res.json({ logoUrl: company.logoUrl, primaryColor: company.primaryColor });
  },
  update: async (req: Request, res: Response) => {
    const companyId = req.user?.companyId;
    if (!companyId) return res.status(403).json({ error: 'Empresa não identificada' });
    const { logoUrl, primaryColor } = req.body;
    const company = await prisma.company.update({ where: { id: companyId }, data: { logoUrl, primaryColor } });
    res.json({ logoUrl: company.logoUrl, primaryColor: company.primaryColor });
  }
};
