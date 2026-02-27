"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.planRepository = void 0;
const prisma_1 = require("../prisma");
exports.planRepository = {
    create: (data) => prisma_1.prisma.plan.create({ data }),
    findById: (id) => prisma_1.prisma.plan.findUnique({ where: { id } }),
    findByName: (name) => prisma_1.prisma.plan.findUnique({ where: { name } }),
    findAll: () => prisma_1.prisma.plan.findMany(),
    update: (id, data) => prisma_1.prisma.plan.update({ where: { id }, data }),
    delete: (id) => prisma_1.prisma.plan.delete({ where: { id } }),
};
