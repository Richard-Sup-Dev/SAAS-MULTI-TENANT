"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cleanDatabase = cleanDatabase;
const prisma_1 = require("../prisma");
async function cleanDatabase() {
    // Ordem importa por FK: Webhook -> Task -> Client/User -> Company -> Plan
    await prisma_1.prisma.webhook.deleteMany();
    await prisma_1.prisma.log.deleteMany();
    await prisma_1.prisma.task.deleteMany();
    await prisma_1.prisma.client.deleteMany();
    await prisma_1.prisma.user.deleteMany();
    await prisma_1.prisma.company.deleteMany();
    // Não limpa Plan para não perder o plano Basic do seed
}
// Se rodado diretamente
if (require.main === module) {
    cleanDatabase().then(() => {
        console.log('Banco limpo');
        process.exit(0);
    });
}
