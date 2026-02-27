// Serviço de Relatórios: gera relatórios customizados por empresa
import { prisma } from '../prisma';

export const reportService = {
  async userCountByCompany(companyId: string) {
    return prisma.user.count({ where: { companyId } });
  },
  async tasksByStatus(companyId: string) {
    return prisma.task.groupBy({
      by: ['status'],
      where: { companyId },
      _count: { status: true }
    });
  },
  // Adicione outros relatórios customizados conforme necessário
};
