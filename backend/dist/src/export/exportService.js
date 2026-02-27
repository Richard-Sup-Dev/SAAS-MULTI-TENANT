"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.exportService = void 0;
// Responsável por exportar dados da empresa em formato JSON (pode ser adaptado para CSV se necessário)
const prisma_1 = require("../prisma");
exports.exportService = {
    async exportUsers(companyId) {
        const users = await prisma_1.prisma.user.findMany({ where: { companyId } });
        return JSON.stringify(users, null, 2);
    },
    async exportClients(companyId) {
        const clients = await prisma_1.prisma.client.findMany({ where: { companyId } });
        return JSON.stringify(clients, null, 2);
    },
    // Para exportar outras entidades, basta seguir o padrão acima
};
