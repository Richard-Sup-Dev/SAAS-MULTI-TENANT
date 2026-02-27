import { Request, Response } from 'express';
import { userService } from '../services/userService';
import { logService } from '../services/logService';
import { prisma } from '../prisma';

export const userController = {
  create: async (req: Request, res: Response) => {
    try {
      const { name, email, password, role } = req.body;
      let companyId = req.user?.companyId;
      if (req.user?.userId === 'demo' && req.body.companyId) {
        companyId = req.body.companyId;
      }
      if (!companyId) return res.status(403).json({ error: 'Empresa não identificada' });
      const user = await userService.createUser({ name, email, password, role, company: { connect: { id: companyId } } });
      res.status(201).json(user);
      try {
        const logData: any = {
          action: `Usuário criado: ${user.email}`,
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
        console.error('Erro ao criar log de usuário:', logError);
      }
    } catch (error) {
      console.error('Erro ao criar usuário:', error);
      res.status(400).json({ error: 'Erro ao criar usuário', details: error instanceof Error ? error.message : error });
    }
  },
  get: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const user = await userService.getUser(Array.isArray(id) ? id[0] : id);
      if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
      let companyId = req.user?.companyId;
      if (req.user?.userId === 'demo') {
        // Demo pode acessar qualquer usuário
        res.json(user);
        return;
      }
      if (user.companyId !== companyId) return res.status(403).json({ error: 'Acesso negado' });
      res.json(user);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao buscar usuário', details: error });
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
      const users = await userService.getUsersByCompany(companyId);
      res.json(Array.isArray(users) ? users : []);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao listar usuários', details: error });
    }
  },
  update: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const userData = await userService.getUser(Array.isArray(id) ? id[0] : id);
      if (!userData) return res.status(404).json({ error: 'Usuário não encontrado' });
      if (req.user?.userId === 'demo') {
        // Demo pode atualizar qualquer usuário
        const user = await userService.updateUser(Array.isArray(id) ? id[0] : id, req.body);
        res.json(user);
        return;
      }
      if (userData.companyId !== req.user?.companyId) return res.status(403).json({ error: 'Acesso negado' });
      const user = await userService.updateUser(Array.isArray(id) ? id[0] : id, req.body);
      res.json(user);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao atualizar usuário', details: error });
    }
  },
  delete: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const userData = await userService.getUser(Array.isArray(id) ? id[0] : id);
      if (!userData) return res.status(404).json({ error: 'Usuário não encontrado' });
      let companyId = req.user?.companyId;
      if (req.user?.userId === 'demo') {
        // Demo pode deletar qualquer usuário, não tenta criar log pois empresa pode não existir mais
        await userService.deleteUser(Array.isArray(id) ? id[0] : id);
        res.status(204).send();
        return;
      }
      if (userData.companyId !== companyId) return res.status(403).json({ error: 'Acesso negado' });
      // Tenta deletar usuário e só cria log se não houver erro
      try {
        await userService.deleteUser(Array.isArray(id) ? id[0] : id);
        // Só tenta criar log se não for demo
        if (req.user?.userId && req.user.userId !== 'demo') {
          const logData: any = {
            action: `Usuário deletado: ${id}`,
            company: { connect: { id: companyId } },
            user: { connect: { id: req.user.userId } }
          };
          await logService.createLog(logData);
        }
        res.status(204).send();
      } catch (error) {
        // Se erro for de integridade (usuário já removido), ignora log
        res.status(204).send();
      }
    } catch (error) {
      res.status(400).json({ error: 'Erro ao deletar usuário', details: error });
    }
  },
};
