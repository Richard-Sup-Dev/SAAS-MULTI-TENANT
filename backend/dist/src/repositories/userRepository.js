"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRepository = void 0;
const prisma_1 = require("../prisma");
exports.userRepository = {
    create: (data) => prisma_1.prisma.user.create({ data }),
    findById: (id) => prisma_1.prisma.user.findUnique({ where: { id } }),
    findByEmail: (email) => prisma_1.prisma.user.findUnique({ where: { email } }),
    findAllByCompany: (companyId) => prisma_1.prisma.user.findMany({ where: { companyId } }),
    update: (id, data) => prisma_1.prisma.user.update({ where: { id }, data }),
    delete: (id) => prisma_1.prisma.user.delete({ where: { id } }),
};
