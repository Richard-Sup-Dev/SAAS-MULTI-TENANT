"use strict";
// Política de retenção de dados e logs
// Exemplo: deletar logs com mais de 90 dias
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteOldLogs = deleteOldLogs;
const prisma_1 = require("../prisma");
async function deleteOldLogs(days = 90) {
    const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    const result = await prisma_1.prisma.log.deleteMany({
        where: { createdAt: { lt: cutoff } },
    });
    return result.count;
}
