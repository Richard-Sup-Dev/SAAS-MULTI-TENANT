import { companyRepository } from '../repositories/companyRepository';
import { logService } from './logService';
import { Prisma } from '@prisma/client';

export const companyService = {
  createCompany: async (data: Prisma.CompanyCreateInput, userContext?: { userId: string, companyId: string }) => {
    const company = await companyRepository.create(data);
    if (userContext) {
      await logService.createLog({
        action: `Empresa criada: ${company.name}`,
        user: { connect: { id: userContext.userId } },
        company: { connect: { id: userContext.companyId } },
      });
    }
    return company;
  },
  getCompany: async (id: string) => {
    return companyRepository.findById(id);
  },
  updateCompany: async (id: string, data: Prisma.CompanyUpdateInput, userContext?: { userId: string, companyId: string }) => {
    const company = await companyRepository.update(id, data);
    if (userContext) {
      await logService.createLog({
        action: `Empresa atualizada: ${company.name}`,
        user: { connect: { id: userContext.userId } },
        company: { connect: { id: userContext.companyId } },
      });
    }
    return company;
  },
  deleteCompany: async (id: string, userContext?: { userId: string, companyId: string }) => {
    const company = await companyRepository.delete(id);
    // Só cria log se userContext existir (não demo-token)
    if (userContext) {
      try {
        await logService.createLog({
          action: `Empresa deletada: ${company.name}`,
          user: { connect: { id: userContext.userId } },
          company: { connect: { id: userContext.companyId } },
        });
      } catch (err) {
        // Se empresa já foi deletada, ignora erro de log
        console.error('Erro ao criar log de deleção de empresa:', err);
      }
    }
    return company;
  },
};
