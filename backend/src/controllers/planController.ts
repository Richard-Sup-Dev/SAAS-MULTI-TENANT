import { Request, Response } from 'express';
import { planService } from '../services/planService';

export const planController = {
  create: async (req: Request, res: Response) => {
    try {
      const { name, description } = req.body;
      // Permitir demo-token criar planos para testes
      if (req.user?.userId !== 'demo' && !req.user) return res.status(403).json({ error: 'Acesso negado' });
      const plan = await planService.createPlan({ name, description });
      res.status(201).json(plan);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao criar plano', details: error });
    }
  },
  get: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const plan = await planService.getPlan(Array.isArray(id) ? id[0] : id);
      if (!plan) return res.status(404).json({ error: 'Plano não encontrado' });
      res.json(plan);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao buscar plano', details: error });
    }
  },
  list: async (_req: Request, res: Response) => {
    try {
      const plans = await planService.getPlans();
      res.json(plans);
    } catch (error) {
      console.error('[PLAN LIST ERROR]', error);
      res.status(400).json({ error: 'Erro ao listar planos', details: error });
    }
  },
  update: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const plan = await planService.updatePlan(Array.isArray(id) ? id[0] : id, req.body);
      res.json(plan);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao atualizar plano', details: error });
    }
  },
  delete: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      await planService.deletePlan(Array.isArray(id) ? id[0] : id);
      res.status(204).send();
    } catch (error) {
      res.status(400).json({ error: 'Erro ao deletar plano', details: error });
    }
  },
};
