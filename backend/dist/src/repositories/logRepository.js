"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logRepository = void 0;
const prisma_1 = require("../prisma");
exports.logRepository = {
    create: (data) => prisma_1.prisma.log.create({ data }),
    findAllByCompany: (companyId) => prisma_1.prisma.log.findMany({ where: { companyId }, orderBy: { createdAt: 'desc' } }),
};
