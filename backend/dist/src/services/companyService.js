"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.companyService = void 0;
const companyRepository_1 = require("../repositories/companyRepository");
const logService_1 = require("./logService");
exports.companyService = {
    createCompany: async (data, userContext) => {
        const company = await companyRepository_1.companyRepository.create(data);
        if (userContext) {
            await logService_1.logService.createLog({
                action: `Empresa criada: ${company.name}`,
                user: { connect: { id: userContext.userId } },
                company: { connect: { id: userContext.companyId } },
            });
        }
        return company;
    },
    getCompany: async (id) => {
        return companyRepository_1.companyRepository.findById(id);
    },
    updateCompany: async (id, data, userContext) => {
        const company = await companyRepository_1.companyRepository.update(id, data);
        if (userContext) {
            await logService_1.logService.createLog({
                action: `Empresa atualizada: ${company.name}`,
                user: { connect: { id: userContext.userId } },
                company: { connect: { id: userContext.companyId } },
            });
        }
        return company;
    },
    deleteCompany: async (id, userContext) => {
        const company = await companyRepository_1.companyRepository.delete(id);
        // Só cria log se userContext existir (não demo-token)
        if (userContext) {
            try {
                await logService_1.logService.createLog({
                    action: `Empresa deletada: ${company.name}`,
                    user: { connect: { id: userContext.userId } },
                    company: { connect: { id: userContext.companyId } },
                });
            }
            catch (err) {
                // Se empresa já foi deletada, ignora erro de log
                console.error('Erro ao criar log de deleção de empresa:', err);
            }
        }
        return company;
    },
};
