"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskController = void 0;
const taskService_1 = require("../services/taskService");
const logService_1 = require("../services/logService");
exports.taskController = {
    create: async (req, res) => {
        var _a, _b, _c;
        try {
            const { title, description, status, clientId, assignedToId } = req.body;
            let companyId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.companyId;
            if (((_b = req.user) === null || _b === void 0 ? void 0 : _b.userId) === 'demo' && req.body.companyId) {
                companyId = req.body.companyId;
            }
            if (!companyId)
                return res.status(403).json({ error: 'Empresa não identificada' });
            const task = await taskService_1.taskService.createTask({
                title,
                description,
                status,
                client: clientId ? { connect: { id: clientId } } : undefined,
                assignedTo: assignedToId ? { connect: { id: assignedToId } } : undefined,
                company: { connect: { id: companyId } },
            });
            res.status(201).json(task);
            try {
                const logData = {
                    action: `Tarefa criada: ${task.title}`,
                    company: { connect: { id: companyId } },
                };
                if (((_c = req.user) === null || _c === void 0 ? void 0 : _c.userId) && req.user.userId !== 'demo') {
                    logData.user = { connect: { id: req.user.userId } };
                }
                await logService_1.logService.createLog(logData);
            }
            catch (logError) {
                console.error('Erro ao criar log de tarefa:', logError);
            }
        }
        catch (error) {
            console.error('Erro ao criar tarefa:', error);
            res.status(400).json({ error: 'Erro ao criar tarefa', details: error instanceof Error ? error.message : error });
        }
    },
    get: async (req, res) => {
        var _a, _b;
        try {
            const { id } = req.params;
            const task = await taskService_1.taskService.getTask(Array.isArray(id) ? id[0] : id);
            if (!task)
                return res.status(404).json({ error: 'Tarefa não encontrada' });
            let companyId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.companyId;
            if (((_b = req.user) === null || _b === void 0 ? void 0 : _b.userId) === 'demo') {
                // Demo pode acessar qualquer tarefa
                res.json(task);
                return;
            }
            if (task.companyId !== companyId)
                return res.status(403).json({ error: 'Acesso negado' });
            res.json(task);
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao buscar tarefa', details: error });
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
            const tasks = await taskService_1.taskService.getTasksByCompany(companyId);
            res.json(Array.isArray(tasks) ? tasks : []);
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao listar tarefas', details: error });
        }
    },
    update: async (req, res) => {
        var _a, _b;
        try {
            const { id } = req.params;
            const taskData = await taskService_1.taskService.getTask(Array.isArray(id) ? id[0] : id);
            if (!taskData)
                return res.status(404).json({ error: 'Tarefa não encontrada' });
            if (((_a = req.user) === null || _a === void 0 ? void 0 : _a.userId) === 'demo') {
                // Demo pode atualizar qualquer tarefa
                const task = await taskService_1.taskService.updateTask(Array.isArray(id) ? id[0] : id, req.body);
                res.json(task);
                return;
            }
            if (taskData.companyId !== ((_b = req.user) === null || _b === void 0 ? void 0 : _b.companyId))
                return res.status(403).json({ error: 'Acesso negado' });
            const task = await taskService_1.taskService.updateTask(Array.isArray(id) ? id[0] : id, req.body);
            res.json(task);
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao atualizar tarefa', details: error });
        }
    },
    delete: async (req, res) => {
        var _a, _b, _c;
        try {
            const { id } = req.params;
            const taskData = await taskService_1.taskService.getTask(Array.isArray(id) ? id[0] : id);
            if (!taskData)
                return res.status(404).json({ error: 'Tarefa não encontrada' });
            let companyId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.companyId;
            if (((_b = req.user) === null || _b === void 0 ? void 0 : _b.userId) === 'demo') {
                // Demo pode deletar qualquer tarefa, não tenta criar log pois empresa pode não existir mais
                await taskService_1.taskService.deleteTask(Array.isArray(id) ? id[0] : id);
                res.status(204).send();
                return;
            }
            if (taskData.companyId !== companyId)
                return res.status(403).json({ error: 'Acesso negado' });
            await taskService_1.taskService.deleteTask(Array.isArray(id) ? id[0] : id);
            try {
                const logData = {
                    action: `Tarefa deletada: ${id}`,
                    company: { connect: { id: companyId } },
                };
                if (((_c = req.user) === null || _c === void 0 ? void 0 : _c.userId) && req.user.userId !== 'demo') {
                    logData.user = { connect: { id: req.user.userId } };
                }
                await logService_1.logService.createLog(logData);
            }
            catch (logError) {
                console.error('Erro ao criar log de tarefa:', logError);
            }
            res.status(204).send();
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao deletar tarefa', details: error });
        }
    },
};
