"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.planController = void 0;
const planService_1 = require("../services/planService");
exports.planController = {
    create: async (req, res) => {
        var _a;
        try {
            const { name, description } = req.body;
            // Permitir demo-token criar planos para testes
            if (((_a = req.user) === null || _a === void 0 ? void 0 : _a.userId) !== 'demo' && !req.user)
                return res.status(403).json({ error: 'Acesso negado' });
            const plan = await planService_1.planService.createPlan({ name, description });
            res.status(201).json(plan);
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao criar plano', details: error });
        }
    },
    get: async (req, res) => {
        try {
            const { id } = req.params;
            const plan = await planService_1.planService.getPlan(Array.isArray(id) ? id[0] : id);
            if (!plan)
                return res.status(404).json({ error: 'Plano não encontrado' });
            res.json(plan);
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao buscar plano', details: error });
        }
    },
    list: async (_req, res) => {
        try {
            const plans = await planService_1.planService.getPlans();
            res.json(plans);
        }
        catch (error) {
            console.error('[PLAN LIST ERROR]', error);
            res.status(400).json({ error: 'Erro ao listar planos', details: error });
        }
    },
    update: async (req, res) => {
        try {
            const { id } = req.params;
            const plan = await planService_1.planService.updatePlan(Array.isArray(id) ? id[0] : id, req.body);
            res.json(plan);
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao atualizar plano', details: error });
        }
    },
    delete: async (req, res) => {
        try {
            const { id } = req.params;
            await planService_1.planService.deletePlan(Array.isArray(id) ? id[0] : id);
            res.status(204).send();
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao deletar plano', details: error });
        }
    },
};
