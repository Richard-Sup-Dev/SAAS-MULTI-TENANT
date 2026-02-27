"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskRepository = void 0;
const prisma_1 = require("../prisma");
exports.taskRepository = {
    create: (data) => prisma_1.prisma.task.create({ data }),
    findById: (id) => prisma_1.prisma.task.findUnique({ where: { id } }),
    findAllByCompany: (companyId) => prisma_1.prisma.task.findMany({ where: { companyId } }),
    update: (id, data) => prisma_1.prisma.task.update({ where: { id }, data }),
    delete: (id) => prisma_1.prisma.task.delete({ where: { id } }),
};
