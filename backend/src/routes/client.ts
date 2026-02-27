import { Router } from 'express';
import { clientController } from '../controllers/clientController';
import { planLimit } from '../middlewares/planLimit';

const router = Router();

router.post('/', planLimit('clients'), clientController.create);
router.get('/:id', clientController.get);
router.get('/', clientController.list);
router.put('/:id', clientController.update);
router.delete('/:id', clientController.delete);

export default router;
