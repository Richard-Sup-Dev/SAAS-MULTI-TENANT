import { Request, Response } from 'express';
import { taskService } from '../services/taskService';
import { logService } from '../services/logService';
import { prisma } from '../prisma';

export const taskController = {
  create: async (req: Request, res: Response) => {
    try {
      const { title, description, status, clientId, assignedToId } = req.body;
      let companyId = req.user?.companyId;
      if (req.user?.userId === 'demo' && req.body.companyId) {
        companyId = req.body.companyId;
      }
      if (!companyId) return res.status(403).json({ error: 'Empresa não identificada' });
      const task = await taskService.createTask({
        title,
        description,
        status,
        client: clientId ? { connect: { id: clientId } } : undefined,
        assignedTo: assignedToId ? { connect: { id: assignedToId } } : undefined,
        company: { connect: { id: companyId } },
      });
      res.status(201).json(task);
      try {
        const logData: any = {
          action: `Tarefa criada: ${task.title}`,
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
        console.error('Erro ao criar log de tarefa:', logError);
      }
    } catch (error) {
      console.error('Erro ao criar tarefa:', error);
      res.status(400).json({ error: 'Erro ao criar tarefa', details: error instanceof Error ? error.message : error });
    }
  },
  get: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const task = await taskService.getTask(Array.isArray(id) ? id[0] : id);
      if (!task) return res.status(404).json({ error: 'Tarefa não encontrada' });
      let companyId = req.user?.companyId;
      if (req.user?.userId === 'demo') {
        // Demo pode acessar qualquer tarefa
        res.json(task);
        return;
      }
      if (task.companyId !== companyId) return res.status(403).json({ error: 'Acesso negado' });
      res.json(task);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao buscar tarefa', details: error });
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
      const tasks = await taskService.getTasksByCompany(companyId);
      res.json(Array.isArray(tasks) ? tasks : []);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao listar tarefas', details: error });
    }
  },
  update: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const taskData = await taskService.getTask(Array.isArray(id) ? id[0] : id);
      if (!taskData) return res.status(404).json({ error: 'Tarefa não encontrada' });
      if (req.user?.userId === 'demo') {
        // Demo pode atualizar qualquer tarefa
        const task = await taskService.updateTask(Array.isArray(id) ? id[0] : id, req.body);
        res.json(task);
        return;
      }
      if (taskData.companyId !== req.user?.companyId) return res.status(403).json({ error: 'Acesso negado' });
      const task = await taskService.updateTask(Array.isArray(id) ? id[0] : id, req.body);
      res.json(task);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao atualizar tarefa', details: error });
    }
  },
  delete: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const taskData = await taskService.getTask(Array.isArray(id) ? id[0] : id);
      if (!taskData) return res.status(404).json({ error: 'Tarefa não encontrada' });
      let companyId = req.user?.companyId;
      if (req.user?.userId === 'demo') {
        // Demo pode deletar qualquer tarefa, não tenta criar log pois empresa pode não existir mais
        await taskService.deleteTask(Array.isArray(id) ? id[0] : id);
        res.status(204).send();
        return;
      }
      if (taskData.companyId !== companyId) return res.status(403).json({ error: 'Acesso negado' });
      await taskService.deleteTask(Array.isArray(id) ? id[0] : id);
      try {
        const logData: any = {
          action: `Tarefa deletada: ${id}`,
          company: { connect: { id: companyId } },
        };
        if (req.user?.userId && req.user.userId !== 'demo') {
          logData.user = { connect: { id: req.user.userId } };
        }
        await logService.createLog(logData);
      } catch (logError) {
        console.error('Erro ao criar log de tarefa:', logError);
      }
      res.status(204).send();
    } catch (error) {
      res.status(400).json({ error: 'Erro ao deletar tarefa', details: error });
    }
  },
};
