import { Request, Response } from 'express';
import { clientService } from '../services/clientService';
import { logService } from '../services/logService';
import { prisma } from '../prisma';

export const clientController = {
  create: async (req: Request, res: Response) => {
    try {
      const { name, email, phone } = req.body;
      let companyId = req.user?.companyId;
      if (req.user?.userId === 'demo' && req.body.companyId) {
        companyId = req.body.companyId;
      }
      if (!companyId) return res.status(403).json({ error: 'Empresa não identificada' });
      const client = await clientService.createClient({ name, email, phone, company: { connect: { id: companyId } } });
      res.status(201).json(client);
      try {
        const logData: any = {
          action: `Cliente criado: ${client.email || client.name}`,
          company: { connect: { id: companyId } },
        };
        if (req.user?.userId && req.user.userId !== 'demo') {
          const userExists = await prisma.user.findUnique({ where: { id: req.user.userId } });
          if (userExists) {
            logData.user = { connect: { id: req.user.userId } };
          }
        }
        await logService.createLog(logData);
      } catch (logError) {
        console.error('Erro ao criar log de cliente:', logError);
      }
    } catch (error) {
      console.error('Erro ao criar cliente:', error);
      res.status(400).json({ error: 'Erro ao criar cliente', details: error instanceof Error ? error.message : error });
    }
  },
  get: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const client = await clientService.getClient(Array.isArray(id) ? id[0] : id);
      if (!client) return res.status(404).json({ error: 'Cliente não encontrado' });
      let companyId = req.user?.companyId;
      if (req.user?.userId === 'demo') {
        // Demo pode acessar qualquer cliente
        res.json(client);
        return;
      }
      if (client.companyId !== companyId) return res.status(403).json({ error: 'Acesso negado' });
      res.json(client);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao buscar cliente', details: error });
    }
  },
  list: async (req: Request, res: Response) => {
    try {
      let companyId = req.user?.companyId;
      if (req.user?.userId === 'demo') {
        companyId = req.body.companyId || req.query.companyId || companyId;
      }
      if (!companyId) {
        res.json([]);
        return;
      }
      const clients = await clientService.getClientsByCompany(companyId);
      res.json(Array.isArray(clients) ? clients : []);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao listar clientes', details: error });
    }
  },
  update: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const clientData = await clientService.getClient(Array.isArray(id) ? id[0] : id);
      if (!clientData) return res.status(404).json({ error: 'Cliente não encontrado' });
      if (req.user?.userId === 'demo') {
        // Demo pode atualizar qualquer cliente
        const client = await clientService.updateClient(Array.isArray(id) ? id[0] : id, req.body);
        res.json(client);
        return;
      }
      if (clientData.companyId !== req.user?.companyId) return res.status(403).json({ error: 'Acesso negado' });
      const client = await clientService.updateClient(Array.isArray(id) ? id[0] : id, req.body);
      res.json(client);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao atualizar cliente', details: error });
    }
  },
  delete: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const clientData = await clientService.getClient(Array.isArray(id) ? id[0] : id);
      if (!clientData) return res.status(404).json({ error: 'Cliente não encontrado' });
      let companyId = req.user?.companyId;
      if (req.user?.userId === 'demo') {
        // Demo pode deletar qualquer cliente, não tenta criar log pois empresa pode não existir mais
        await clientService.deleteClient(Array.isArray(id) ? id[0] : id);
        res.status(204).send();
        return;
      }
      if (clientData.companyId !== companyId) return res.status(403).json({ error: 'Acesso negado' });
      await clientService.deleteClient(Array.isArray(id) ? id[0] : id);
      try {
        const logData: any = {
          action: `Cliente deletado: ${id}`,
          company: { connect: { id: companyId } },
        };
        if (req.user?.userId && req.user.userId !== 'demo') {
          logData.user = { connect: { id: req.user.userId } };
        }
        await logService.createLog(logData);
      } catch (logError) {
        console.error('Erro ao criar log de cliente:', logError);
      }
      res.status(204).send();
    } catch (error) {
      res.status(400).json({ error: 'Erro ao deletar cliente', details: error });
    }
  },
};
