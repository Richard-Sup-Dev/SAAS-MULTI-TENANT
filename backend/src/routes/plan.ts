import { Router } from 'express';
import { planController } from '../controllers/planController';
import { requireRole } from '../middlewares/role';

const router = Router();

router.post('/', requireRole('ADMIN'), planController.create);
router.get('/:id', planController.get);
router.get('/', planController.list);
router.put('/:id', requireRole('ADMIN'), planController.update);
router.delete('/:id', requireRole('ADMIN'), planController.delete);

export default router;
