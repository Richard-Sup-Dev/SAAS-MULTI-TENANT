import { Request, Response } from 'express';
import { companyService } from '../services/companyService';

export const companyController = {
  create: async (req: Request, res: Response) => {
    try {
      const { name, planId } = req.body;
      // Permitir demo-token criar empresas para testes automatizados
      let userContext = req.user ? { userId: req.user.userId, companyId: req.user.companyId } : undefined;
      if (req.user?.userId === 'demo') {
        userContext = undefined;
      }
      const company = await companyService.createCompany({ name, plan: { connect: { id: planId } } }, userContext);
      res.status(201).json(company);
    } catch (error) {
      console.error('Erro ao criar empresa:', error);
      res.status(400).json({ error: 'Erro ao criar empresa', details: error instanceof Error ? error.message : String(error) });
    }
  },
  get: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const company = await companyService.getCompany(Array.isArray(id) ? id[0] : id);
      if (!company) return res.status(404).json({ error: 'Empresa não encontrada' });
      if (req.user?.userId !== 'demo' && company.id !== req.user?.companyId) return res.status(403).json({ error: 'Acesso negado' });
      res.json(company);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao buscar empresa', details: error });
    }
  },
  update: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const companyData = await companyService.getCompany(Array.isArray(id) ? id[0] : id);
      if (!companyData) return res.status(404).json({ error: 'Empresa não encontrada' });
      if (req.user?.userId === 'demo') {
        // Demo pode atualizar qualquer empresa
        const company = await companyService.updateCompany(Array.isArray(id) ? id[0] : id, req.body, undefined);
        res.json(company);
        return;
      }
      if (companyData.id !== req.user?.companyId) return res.status(403).json({ error: 'Acesso negado' });
      const userContext = req.user ? { userId: req.user.userId, companyId: req.user.companyId } : undefined;
      const company = await companyService.updateCompany(Array.isArray(id) ? id[0] : id, req.body, userContext);
      res.json(company);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao atualizar empresa', details: error });
    }
  },
  delete: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const companyData = await companyService.getCompany(Array.isArray(id) ? id[0] : id);
      if (!companyData) return res.status(404).json({ error: 'Empresa não encontrada' });
      if (req.user?.userId === 'demo') {
        // Demo pode deletar qualquer empresa
        await companyService.deleteCompany(Array.isArray(id) ? id[0] : id, undefined);
        res.status(204).send();
        return;
      }
      if (companyData.id !== req.user?.companyId) return res.status(403).json({ error: 'Acesso negado' });
      const userContext = req.user ? { userId: req.user.userId, companyId: req.user.companyId } : undefined;
      await companyService.deleteCompany(Array.isArray(id) ? id[0] : id, userContext);
      res.status(204).send();
    } catch (error) {
      console.error('[DELETE COMPANY] Erro ao deletar empresa:', error);
      res.status(400).json({ error: 'Erro ao deletar empresa', details: error });
    }
  },
};
