// Serviço de Auditoria Avançada: registra e consulta eventos sensíveis
import { prisma } from '../prisma';

export type AuditAction = 'LOGIN' | 'LOGOUT' | 'DATA_EXPORT' | 'PERMISSION_CHANGE';

export const auditService = {
  async log(action: AuditAction, userId: string, companyId: string, details?: any) {
    // Simples: salva como log comum, pode ser expandido para tabela própria
    await prisma.log.create({
      data: {
        action: `[AUDIT] ${action} ${details ? JSON.stringify(details) : ''}`,
        user: { connect: { id: userId } },
        company: { connect: { id: companyId } }
      }
    });
  },
  async getByCompany(companyId: string) {
    return prisma.log.findMany({
      where: { companyId, action: { contains: '[AUDIT]' } },
      orderBy: { createdAt: 'desc' }
    });
  }
};
