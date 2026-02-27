"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyticsService = void 0;
// Serviço de Analytics: métricas de uso e eventos customizados
const prisma_1 = require("../prisma");
exports.analyticsService = {
    async countLogins(companyId) {
        return prisma_1.prisma.log.count({
            where: { companyId, action: { contains: '[AUDIT] LOGIN' } }
        });
    },
    async countTasksCompleted(companyId) {
        return prisma_1.prisma.task.count({
            where: { companyId, status: 'COMPLETED' }
        });
    },
    // Adicione outras métricas customizadas conforme necessário
};
