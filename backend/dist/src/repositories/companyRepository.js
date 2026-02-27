"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.companyRepository = void 0;
const prisma_1 = require("../prisma");
exports.companyRepository = {
    create: (data) => prisma_1.prisma.company.create({ data }),
    findById: (id) => prisma_1.prisma.company.findUnique({ where: { id } }),
    findAllByPlan: (planId) => prisma_1.prisma.company.findMany({ where: { planId } }),
    update: (id, data) => prisma_1.prisma.company.update({ where: { id }, data }),
    delete: (id) => prisma_1.prisma.company.delete({ where: { id } }),
};
