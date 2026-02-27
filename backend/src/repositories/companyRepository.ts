import { Prisma } from '@prisma/client';
import { prisma } from '../prisma';

export const companyRepository = {
  create: (data: Prisma.CompanyCreateInput) => prisma.company.create({ data }),
  findById: (id: string) => prisma.company.findUnique({ where: { id } }),
  findAllByPlan: (planId: string) => prisma.company.findMany({ where: { planId } }),
  update: (id: string, data: Prisma.CompanyUpdateInput) => prisma.company.update({ where: { id }, data }),
  delete: (id: string) => prisma.company.delete({ where: { id } }),
};
