"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reportService = void 0;
// Serviço de Relatórios: gera relatórios customizados por empresa
const prisma_1 = require("../prisma");
exports.reportService = {
    async userCountByCompany(companyId) {
        return prisma_1.prisma.user.count({ where: { companyId } });
    },
    async tasksByStatus(companyId) {
        return prisma_1.prisma.task.groupBy({
            by: ['status'],
            where: { companyId },
            _count: { status: true }
        });
    },
    // Adicione outros relatórios customizados conforme necessário
};
