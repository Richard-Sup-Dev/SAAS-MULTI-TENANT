import { Router } from 'express';
import { companyController } from '../controllers/companyController';
import { requireRole } from '../middlewares/role';

const router = Router();

// Apenas ADMIN pode criar, atualizar ou deletar empresas
router.post('/', requireRole('ADMIN'), companyController.create);
router.put('/:id', requireRole('ADMIN'), companyController.update);
router.delete('/:id', requireRole('ADMIN'), companyController.delete);

// ADMIN e EMPLOYEE podem consultar
router.get('/:id', companyController.get);

export default router;
