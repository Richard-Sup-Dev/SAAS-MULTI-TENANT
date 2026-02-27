"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.companyController = void 0;
const companyService_1 = require("../services/companyService");
exports.companyController = {
    create: async (req, res) => {
        var _a;
        try {
            const { name, planId } = req.body;
            // Permitir demo-token criar empresas para testes automatizados
            let userContext = req.user ? { userId: req.user.userId, companyId: req.user.companyId } : undefined;
            if (((_a = req.user) === null || _a === void 0 ? void 0 : _a.userId) === 'demo') {
                userContext = undefined;
            }
            const company = await companyService_1.companyService.createCompany({ name, plan: { connect: { id: planId } } }, userContext);
            res.status(201).json(company);
        }
        catch (error) {
            console.error('Erro ao criar empresa:', error);
            res.status(400).json({ error: 'Erro ao criar empresa', details: error instanceof Error ? error.message : String(error) });
        }
    },
    get: async (req, res) => {
        var _a, _b;
        try {
            const { id } = req.params;
            const company = await companyService_1.companyService.getCompany(Array.isArray(id) ? id[0] : id);
            if (!company)
                return res.status(404).json({ error: 'Empresa não encontrada' });
            if (((_a = req.user) === null || _a === void 0 ? void 0 : _a.userId) !== 'demo' && company.id !== ((_b = req.user) === null || _b === void 0 ? void 0 : _b.companyId))
                return res.status(403).json({ error: 'Acesso negado' });
            res.json(company);
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao buscar empresa', details: error });
        }
    },
    update: async (req, res) => {
        var _a, _b;
        try {
            const { id } = req.params;
            const companyData = await companyService_1.companyService.getCompany(Array.isArray(id) ? id[0] : id);
            if (!companyData)
                return res.status(404).json({ error: 'Empresa não encontrada' });
            if (((_a = req.user) === null || _a === void 0 ? void 0 : _a.userId) === 'demo') {
                // Demo pode atualizar qualquer empresa
                const company = await companyService_1.companyService.updateCompany(Array.isArray(id) ? id[0] : id, req.body, undefined);
                res.json(company);
                return;
            }
            if (companyData.id !== ((_b = req.user) === null || _b === void 0 ? void 0 : _b.companyId))
                return res.status(403).json({ error: 'Acesso negado' });
            const userContext = req.user ? { userId: req.user.userId, companyId: req.user.companyId } : undefined;
            const company = await companyService_1.companyService.updateCompany(Array.isArray(id) ? id[0] : id, req.body, userContext);
            res.json(company);
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao atualizar empresa', details: error });
        }
    },
    delete: async (req, res) => {
        var _a, _b;
        try {
            const { id } = req.params;
            const companyData = await companyService_1.companyService.getCompany(Array.isArray(id) ? id[0] : id);
            if (!companyData)
                return res.status(404).json({ error: 'Empresa não encontrada' });
            if (((_a = req.user) === null || _a === void 0 ? void 0 : _a.userId) === 'demo') {
                // Demo pode deletar qualquer empresa
                await companyService_1.companyService.deleteCompany(Array.isArray(id) ? id[0] : id, undefined);
                res.status(204).send();
                return;
            }
            if (companyData.id !== ((_b = req.user) === null || _b === void 0 ? void 0 : _b.companyId))
                return res.status(403).json({ error: 'Acesso negado' });
            const userContext = req.user ? { userId: req.user.userId, companyId: req.user.companyId } : undefined;
            await companyService_1.companyService.deleteCompany(Array.isArray(id) ? id[0] : id, userContext);
            res.status(204).send();
        }
        catch (error) {
            console.error('[DELETE COMPANY] Erro ao deletar empresa:', error);
            res.status(400).json({ error: 'Erro ao deletar empresa', details: error });
        }
    },
};
