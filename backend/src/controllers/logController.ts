import { Request, Response } from 'express';
import { logService } from '../services/logService';

export const logController = {
  list: async (req: Request, res: Response) => {
    try {
      const companyId = req.user?.companyId || '';
      if (!companyId && req.user?.userId !== 'demo') return res.status(403).json({ error: 'Empresa não identificada' });
      const logs = await logService.getLogsByCompany(companyId);
      res.json(logs);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao listar logs', details: error });
    }
  },
};
