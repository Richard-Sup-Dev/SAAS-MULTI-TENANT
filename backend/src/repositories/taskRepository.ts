import { Prisma } from '@prisma/client';
import { prisma } from '../prisma';

export const taskRepository = {
  create: (data: Prisma.TaskCreateInput) => prisma.task.create({ data }),
  findById: (id: string) => prisma.task.findUnique({ where: { id } }),
  findAllByCompany: (companyId: string) => prisma.task.findMany({ where: { companyId } }),
  update: (id: string, data: Prisma.TaskUpdateInput) => prisma.task.update({ where: { id }, data }),
  delete: (id: string) => prisma.task.delete({ where: { id } }),
};
