// Serviço de Analytics: métricas de uso e eventos customizados
import { prisma } from '../prisma';

export const analyticsService = {
  async countLogins(companyId: string) {
    return prisma.log.count({
      where: { companyId, action: { contains: '[AUDIT] LOGIN' } }
    });
  },
  async countTasksCompleted(companyId: string) {
    return prisma.task.count({
      where: { companyId, status: 'COMPLETED' }
    });
  },
  // Adicione outras métricas customizadas conforme necessário
};
