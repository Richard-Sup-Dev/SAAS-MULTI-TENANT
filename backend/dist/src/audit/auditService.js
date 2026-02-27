"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.auditService = void 0;
// Serviço de Auditoria Avançada: registra e consulta eventos sensíveis
const prisma_1 = require("../prisma");
exports.auditService = {
    async log(action, userId, companyId, details) {
        // Simples: salva como log comum, pode ser expandido para tabela própria
        await prisma_1.prisma.log.create({
            data: {
                action: `[AUDIT] ${action} ${details ? JSON.stringify(details) : ''}`,
                user: { connect: { id: userId } },
                company: { connect: { id: companyId } }
            }
        });
    },
    async getByCompany(companyId) {
        return prisma_1.prisma.log.findMany({
            where: { companyId, action: { contains: '[AUDIT]' } },
            orderBy: { createdAt: 'desc' }
        });
    }
};
