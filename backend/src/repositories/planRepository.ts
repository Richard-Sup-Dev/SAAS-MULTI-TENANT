import { Prisma } from '@prisma/client';
import { prisma } from '../prisma';

export const planRepository = {
  create: (data: Prisma.PlanCreateInput) => prisma.plan.create({ data }),
  findById: (id: string) => prisma.plan.findUnique({ where: { id } }),
  findByName: (name: string) => prisma.plan.findUnique({ where: { name } }),
  findAll: () => prisma.plan.findMany(),
  update: (id: string, data: Prisma.PlanUpdateInput) => prisma.plan.update({ where: { id }, data }),
  delete: (id: string) => prisma.plan.delete({ where: { id } }),
};
