"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = void 0;
const userService_1 = require("../services/userService");
const logService_1 = require("../services/logService");
exports.userController = {
    create: async (req, res) => {
        var _a, _b, _c;
        try {
            const { name, email, password, role } = req.body;
            let companyId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.companyId;
            if (((_b = req.user) === null || _b === void 0 ? void 0 : _b.userId) === 'demo' && req.body.companyId) {
                companyId = req.body.companyId;
            }
            if (!companyId)
                return res.status(403).json({ error: 'Empresa não identificada' });
            const user = await userService_1.userService.createUser({ name, email, password, role, company: { connect: { id: companyId } } });
            res.status(201).json(user);
            try {
                const logData = {
                    action: `Usuário criado: ${user.email}`,
                    company: { connect: { id: companyId } },
                };
                if (((_c = req.user) === null || _c === void 0 ? void 0 : _c.userId) && req.user.userId !== 'demo') {
                    logData.user = { connect: { id: req.user.userId } };
                }
                await logService_1.logService.createLog(logData);
            }
            catch (logError) {
                console.error('Erro ao criar log de usuário:', logError);
            }
        }
        catch (error) {
            console.error('Erro ao criar usuário:', error);
            res.status(400).json({ error: 'Erro ao criar usuário', details: error instanceof Error ? error.message : error });
        }
    },
    get: async (req, res) => {
        var _a, _b;
        try {
            const { id } = req.params;
            const user = await userService_1.userService.getUser(Array.isArray(id) ? id[0] : id);
            if (!user)
                return res.status(404).json({ error: 'Usuário não encontrado' });
            let companyId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.companyId;
            if (((_b = req.user) === null || _b === void 0 ? void 0 : _b.userId) === 'demo') {
                // Demo pode acessar qualquer usuário
                res.json(user);
                return;
            }
            if (user.companyId !== companyId)
                return res.status(403).json({ error: 'Acesso negado' });
            res.json(user);
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao buscar usuário', details: error });
        }
    },
    list: async (req, res) => {
        var _a, _b;
        try {
            let companyId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.companyId;
            if (((_b = req.user) === null || _b === void 0 ? void 0 : _b.userId) === 'demo') {
                companyId = req.body.companyId || req.query.companyId || companyId;
            }
            if (!companyId) {
                res.json([]);
                return;
            }
            const users = await userService_1.userService.getUsersByCompany(companyId);
            res.json(Array.isArray(users) ? users : []);
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao listar usuários', details: error });
        }
    },
    update: async (req, res) => {
        var _a, _b;
        try {
            const { id } = req.params;
            const userData = await userService_1.userService.getUser(Array.isArray(id) ? id[0] : id);
            if (!userData)
                return res.status(404).json({ error: 'Usuário não encontrado' });
            if (((_a = req.user) === null || _a === void 0 ? void 0 : _a.userId) === 'demo') {
                // Demo pode atualizar qualquer usuário
                const user = await userService_1.userService.updateUser(Array.isArray(id) ? id[0] : id, req.body);
                res.json(user);
                return;
            }
            if (userData.companyId !== ((_b = req.user) === null || _b === void 0 ? void 0 : _b.companyId))
                return res.status(403).json({ error: 'Acesso negado' });
            const user = await userService_1.userService.updateUser(Array.isArray(id) ? id[0] : id, req.body);
            res.json(user);
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao atualizar usuário', details: error });
        }
    },
    delete: async (req, res) => {
        var _a, _b, _c;
        try {
            const { id } = req.params;
            const userData = await userService_1.userService.getUser(Array.isArray(id) ? id[0] : id);
            if (!userData)
                return res.status(404).json({ error: 'Usuário não encontrado' });
            let companyId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.companyId;
            if (((_b = req.user) === null || _b === void 0 ? void 0 : _b.userId) === 'demo') {
                // Demo pode deletar qualquer usuário, não tenta criar log pois empresa pode não existir mais
                await userService_1.userService.deleteUser(Array.isArray(id) ? id[0] : id);
                res.status(204).send();
                return;
            }
            if (userData.companyId !== companyId)
                return res.status(403).json({ error: 'Acesso negado' });
            // Tenta deletar usuário e só cria log se não houver erro
            try {
                await userService_1.userService.deleteUser(Array.isArray(id) ? id[0] : id);
                // Só tenta criar log se não for demo
                if (((_c = req.user) === null || _c === void 0 ? void 0 : _c.userId) && req.user.userId !== 'demo') {
                    const logData = {
                        action: `Usuário deletado: ${id}`,
                        company: { connect: { id: companyId } },
                        user: { connect: { id: req.user.userId } }
                    };
                    await logService_1.logService.createLog(logData);
                }
                res.status(204).send();
            }
            catch (error) {
                // Se erro for de integridade (usuário já removido), ignora log
                res.status(204).send();
            }
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao deletar usuário', details: error });
        }
    },
};
