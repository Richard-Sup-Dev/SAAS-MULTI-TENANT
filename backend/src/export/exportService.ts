// Responsável por exportar dados da empresa em formato JSON (pode ser adaptado para CSV se necessário)
import { prisma } from '../prisma';

export const exportService = {
  async exportUsers(companyId: string) {
    const users = await prisma.user.findMany({ where: { companyId } });
    return JSON.stringify(users, null, 2);
  },
  async exportClients(companyId: string) {
    const clients = await prisma.client.findMany({ where: { companyId } });
    return JSON.stringify(clients, null, 2);
  },
  // Para exportar outras entidades, basta seguir o padrão acima
};
