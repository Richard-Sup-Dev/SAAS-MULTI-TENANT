import { Request, Response } from 'express';
import { prisma } from '../prisma';

export const exportController = {
  logsCsv: async (req: Request, res: Response) => {
    const companyId = req.user?.companyId;
    if (!companyId) return res.status(403).json({ error: 'Empresa não identificada' });
    const logs = await prisma.log.findMany({ where: { companyId }, orderBy: { createdAt: 'desc' } });
    const csv = [
      'id,action,userId,createdAt',
      ...logs.map(l => `${l.id},"${l.action}",${l.userId || ''},${l.createdAt.toISOString()}`)
    ].join('\n');
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="logs.csv"');
    res.send(csv);
  },
  reportSummary: async (req: Request, res: Response) => {
    const companyId = req.user?.companyId;
    if (!companyId) return res.status(403).json({ error: 'Empresa não identificada' });
    // Exemplo: sumariza ações por tipo
    const logs = await prisma.log.findMany({ where: { companyId } });
    const summary = logs.reduce((acc, l) => {
      const key = l.action.split(':')[0];
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    res.json(summary);
  }
};
