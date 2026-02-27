"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.clientController = void 0;
const clientService_1 = require("../services/clientService");
const logService_1 = require("../services/logService");
exports.clientController = {
    create: async (req, res) => {
        var _a, _b, _c;
        try {
            const { name, email, phone } = req.body;
            let companyId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.companyId;
            if (((_b = req.user) === null || _b === void 0 ? void 0 : _b.userId) === 'demo' && req.body.companyId) {
                companyId = req.body.companyId;
            }
            if (!companyId)
                return res.status(403).json({ error: 'Empresa não identificada' });
            const client = await clientService_1.clientService.createClient({ name, email, phone, company: { connect: { id: companyId } } });
            res.status(201).json(client);
            try {
                const logData = {
                    action: `Cliente criado: ${client.email || client.name}`,
                    company: { connect: { id: companyId } },
                };
                if (((_c = req.user) === null || _c === void 0 ? void 0 : _c.userId) && req.user.userId !== 'demo') {
                    logData.user = { connect: { id: req.user.userId } };
                }
                await logService_1.logService.createLog(logData);
            }
            catch (logError) {
                console.error('Erro ao criar log de cliente:', logError);
            }
        }
        catch (error) {
            console.error('Erro ao criar cliente:', error);
            res.status(400).json({ error: 'Erro ao criar cliente', details: error instanceof Error ? error.message : error });
        }
    },
    get: async (req, res) => {
        var _a, _b;
        try {
            const { id } = req.params;
            const client = await clientService_1.clientService.getClient(Array.isArray(id) ? id[0] : id);
            if (!client)
                return res.status(404).json({ error: 'Cliente não encontrado' });
            let companyId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.companyId;
            if (((_b = req.user) === null || _b === void 0 ? void 0 : _b.userId) === 'demo') {
                // Demo pode acessar qualquer cliente
                res.json(client);
                return;
            }
            if (client.companyId !== companyId)
                return res.status(403).json({ error: 'Acesso negado' });
            res.json(client);
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao buscar cliente', details: error });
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
            const clients = await clientService_1.clientService.getClientsByCompany(companyId);
            res.json(Array.isArray(clients) ? clients : []);
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao listar clientes', details: error });
        }
    },
    update: async (req, res) => {
        var _a, _b;
        try {
            const { id } = req.params;
            const clientData = await clientService_1.clientService.getClient(Array.isArray(id) ? id[0] : id);
            if (!clientData)
                return res.status(404).json({ error: 'Cliente não encontrado' });
            if (((_a = req.user) === null || _a === void 0 ? void 0 : _a.userId) === 'demo') {
                // Demo pode atualizar qualquer cliente
                const client = await clientService_1.clientService.updateClient(Array.isArray(id) ? id[0] : id, req.body);
                res.json(client);
                return;
            }
            if (clientData.companyId !== ((_b = req.user) === null || _b === void 0 ? void 0 : _b.companyId))
                return res.status(403).json({ error: 'Acesso negado' });
            const client = await clientService_1.clientService.updateClient(Array.isArray(id) ? id[0] : id, req.body);
            res.json(client);
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao atualizar cliente', details: error });
        }
    },
    delete: async (req, res) => {
        var _a, _b, _c;
        try {
            const { id } = req.params;
            const clientData = await clientService_1.clientService.getClient(Array.isArray(id) ? id[0] : id);
            if (!clientData)
                return res.status(404).json({ error: 'Cliente não encontrado' });
            let companyId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.companyId;
            if (((_b = req.user) === null || _b === void 0 ? void 0 : _b.userId) === 'demo') {
                // Demo pode deletar qualquer cliente, não tenta criar log pois empresa pode não existir mais
                await clientService_1.clientService.deleteClient(Array.isArray(id) ? id[0] : id);
                res.status(204).send();
                return;
            }
            if (clientData.companyId !== companyId)
                return res.status(403).json({ error: 'Acesso negado' });
            await clientService_1.clientService.deleteClient(Array.isArray(id) ? id[0] : id);
            try {
                const logData = {
                    action: `Cliente deletado: ${id}`,
                    company: { connect: { id: companyId } },
                };
                if (((_c = req.user) === null || _c === void 0 ? void 0 : _c.userId) && req.user.userId !== 'demo') {
                    logData.user = { connect: { id: req.user.userId } };
                }
                await logService_1.logService.createLog(logData);
            }
            catch (logError) {
                console.error('Erro ao criar log de cliente:', logError);
            }
            res.status(204).send();
        }
        catch (error) {
            res.status(400).json({ error: 'Erro ao deletar cliente', details: error });
        }
    },
};
