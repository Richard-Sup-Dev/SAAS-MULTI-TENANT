import { Prisma } from '@prisma/client';
import { prisma } from '../prisma';

export const logRepository = {
  create: (data: Prisma.LogCreateInput) => prisma.log.create({ data }),
  findAllByCompany: (companyId: string) =>
    prisma.log.findMany({ where: { companyId }, orderBy: { createdAt: 'desc' } }),
};
