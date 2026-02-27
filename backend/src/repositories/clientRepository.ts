import { Prisma } from '@prisma/client';
import { prisma } from '../prisma';

export const clientRepository = {
  create: (data: Prisma.ClientCreateInput) => prisma.client.create({ data }),
  findById: (id: string) => prisma.client.findUnique({ where: { id } }),
  findAllByCompany: (companyId: string) => prisma.client.findMany({ where: { companyId } }),
  update: (id: string, data: Prisma.ClientUpdateInput) => prisma.client.update({ where: { id }, data }),
  delete: (id: string) => prisma.client.delete({ where: { id } }),
};
