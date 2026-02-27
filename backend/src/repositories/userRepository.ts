import { Prisma } from '@prisma/client';
import { prisma } from '../prisma';

export const userRepository = {
  create: (data: Prisma.UserCreateInput) => prisma.user.create({ data }),
  findById: (id: string) => prisma.user.findUnique({ where: { id } }),
  findByEmail: (email: string) => prisma.user.findUnique({ where: { email } }),
  findAllByCompany: (companyId: string) => prisma.user.findMany({ where: { companyId } }),
  update: (id: string, data: Prisma.UserUpdateInput) => prisma.user.update({ where: { id }, data }),
  delete: (id: string) => prisma.user.delete({ where: { id } }),
};
