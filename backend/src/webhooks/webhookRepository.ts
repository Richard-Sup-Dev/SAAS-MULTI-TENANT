import { Webhook } from '@prisma/client';
import { prisma } from '../prisma';

export const webhookRepository = {
  async create(data: { url: string; event: string; companyId: string }) {
    console.log('[WEBHOOK][CREATE] data:', data);
    const result = await prisma.webhook.create({ data });
    console.log('[WEBHOOK][CREATE][RESULT]', result);
    return result;
  },
  async findByCompany(companyId: string) {
    const result = await prisma.webhook.findMany({ where: { companyId } });
    console.log('[WEBHOOK][FIND_BY_COMPANY]', companyId, result);
    return result;
  },
  async findByEventAndCompany(event: string, companyId: string) {
    return prisma.webhook.findMany({ where: { event, companyId } });
  }
};
