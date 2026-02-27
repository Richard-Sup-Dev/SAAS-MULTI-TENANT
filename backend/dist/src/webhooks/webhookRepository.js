"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.webhookRepository = void 0;
const prisma_1 = require("../prisma");
exports.webhookRepository = {
    async create(data) {
        return prisma_1.prisma.webhook.create({ data });
    },
    async findByCompany(companyId) {
        return prisma_1.prisma.webhook.findMany({ where: { companyId } });
    },
    async findByEventAndCompany(event, companyId) {
        return prisma_1.prisma.webhook.findMany({ where: { event, companyId } });
    }
};
