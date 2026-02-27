import { planRepository } from '../repositories/planRepository';
import { Prisma } from '@prisma/client';

export const planService = {
  createPlan: async (data: Prisma.PlanCreateInput) => {
    return planRepository.create(data);
  },
  getPlan: async (id: string) => {
    return planRepository.findById(id);
  },
  getPlans: async () => {
    return planRepository.findAll();
  },
  updatePlan: async (id: string, data: Prisma.PlanUpdateInput) => {
    return planRepository.update(id, data);
  },
  deletePlan: async (id: string) => {
    return planRepository.delete(id);
  },
};
