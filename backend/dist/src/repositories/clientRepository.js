"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.clientRepository = void 0;
const prisma_1 = require("../prisma");
exports.clientRepository = {
    create: (data) => prisma_1.prisma.client.create({ data }),
    findById: (id) => prisma_1.prisma.client.findUnique({ where: { id } }),
    findAllByCompany: (companyId) => prisma_1.prisma.client.findMany({ where: { companyId } }),
    update: (id, data) => prisma_1.prisma.client.update({ where: { id }, data }),
    delete: (id) => prisma_1.prisma.client.delete({ where: { id } }),
};
