"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dashboardController = void 0;
const prisma_1 = require("../prisma");
exports.dashboardController = {
    metrics: async (req, res) => {
        var _a, _b, _c, _d;
        try {
            const companyId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.companyId;
            if (!companyId)
                return res.status(403).json({ error: 'Empresa não identificada' });
            const [totalClients, totalTasks, openTasks, completedTasks, totalUsers, company, logs] = await Promise.all([
                prisma_1.prisma.client.count({ where: { companyId } }),
                prisma_1.prisma.task.count({ where: { companyId } }),
                prisma_1.prisma.task.count({ where: { companyId, status: 'PENDING' } }),
                prisma_1.prisma.task.count({ where: { companyId, status: 'COMPLETED' } }),
                prisma_1.prisma.user.count({ where: { companyId } }),
                prisma_1.prisma.company.findUnique({
                    where: { id: companyId },
                    include: { plan: true }
                }),
                prisma_1.prisma.log.findMany({
                    where: { companyId },
                    orderBy: { createdAt: 'desc' },
                    take: 8
                })
            ]);
            // Limites do plano (mock ou campos reais se existirem)
            let planLimits = { maxUsers: 10, maxClients: 100 };
            if (((_b = company === null || company === void 0 ? void 0 : company.plan) === null || _b === void 0 ? void 0 : _b.name) === 'Basic')
                planLimits = { maxUsers: 3, maxClients: 20 };
            if (((_c = company === null || company === void 0 ? void 0 : company.plan) === null || _c === void 0 ? void 0 : _c.name) === 'Enterprise')
                planLimits = { maxUsers: 100, maxClients: 1000 };
            res.json({
                totalClients,
                totalTasks,
                openTasks,
                completedTasks,
                totalUsers,
                plan: ((_d = company === null || company === void 0 ? void 0 : company.plan) === null || _d === void 0 ? void 0 : _d.name) || 'Indefinido',
                planLimits,
                usersUsage: totalUsers,
                clientsUsage: totalClients,
                logs: logs.map(l => ({
                    id: l.id,
                    action: l.action,
                    createdAt: l.createdAt
                })),
                companyName: (company === null || company === void 0 ? void 0 : company.name) || ''
            });
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao buscar métricas', details: error });
        }
    },
};
