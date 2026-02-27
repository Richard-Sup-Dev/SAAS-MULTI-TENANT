// Política de retenção de dados e logs
// Exemplo: deletar logs com mais de 90 dias

import { prisma } from '../prisma';

export async function deleteOldLogs(days = 90) {
  const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  const result = await prisma.log.deleteMany({
    where: { createdAt: { lt: cutoff } },
  });
  return result.count;
}
