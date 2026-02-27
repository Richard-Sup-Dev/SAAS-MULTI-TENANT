import { Request, Response } from 'express';
import { prisma } from '../prisma';

export const dashboardController = {
  metrics: async (req: Request, res: Response) => {
    try {
      const companyId = req.user?.companyId;
      if (!companyId) return res.status(403).json({ error: 'Empresa não identificada' });
        const [
          totalClients,
          totalTasks,
          openTasks,
          completedTasks,
          totalUsers,
          company,
          logs
        ] = await Promise.all([
          prisma.client.count({ where: { companyId } }),
          prisma.task.count({ where: { companyId } }),
          prisma.task.count({ where: { companyId, status: 'PENDING' } }),
          prisma.task.count({ where: { companyId, status: 'COMPLETED' } }),
          prisma.user.count({ where: { companyId } }),
          prisma.company.findUnique({
            where: { id: companyId },
            include: { plan: true }
          }),
          prisma.log.findMany({
            where: { companyId },
            orderBy: { createdAt: 'desc' },
            take: 8
          })
        ]);

        // Limites do plano (mock ou campos reais se existirem)
        let planLimits = { maxUsers: 10, maxClients: 100 };
        if (company?.plan?.name === 'Basic') planLimits = { maxUsers: 3, maxClients: 20 };
        if (company?.plan?.name === 'Enterprise') planLimits = { maxUsers: 100, maxClients: 1000 };

      res.json({
        totalClients,
        totalTasks,
        openTasks,
        completedTasks,
          totalUsers,
          plan: company?.plan?.name || 'Indefinido',
          planLimits,
          usersUsage: totalUsers,
          clientsUsage: totalClients,
          logs: logs.map(l => ({
            id: l.id,
            action: l.action,
            createdAt: l.createdAt
          })),
          companyName: company?.name || ''
      });
    } catch (error) {
      res.status(400).json({ error: 'Erro ao buscar métricas', details: error });
    }
  },
};
