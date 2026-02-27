"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logController = void 0;
const logService_1 = require("../services/logService");
exports.logController = {
    list: async (req, res) => {
        var _a, _b;
        try {
            const companyId = ((_a = req.user) === null || _a === void 0 ? void 0 : _a.companyId) || '';
            if (!companyId && ((_b = req.user) === null || _b === void 0 ? void 0 : _b.userId) !== 'demo')
                return res.status(403).json({ error: 'Empresa não identificada' });
            const logs = await logService_1.logService.getLogsByCompany(companyId);
            res.json(logs);
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao listar logs', details: error });
        }
    },
};
