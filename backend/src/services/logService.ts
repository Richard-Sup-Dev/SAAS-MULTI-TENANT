import { logRepository } from '../repositories/logRepository';
import { Prisma } from '@prisma/client';

export const logService = {
  createLog: async (data: Prisma.LogCreateInput) => {
    return logRepository.create(data);
  },
  getLogsByCompany: async (companyId: string) => {
    return logRepository.findAllByCompany(companyId);
  },
};
