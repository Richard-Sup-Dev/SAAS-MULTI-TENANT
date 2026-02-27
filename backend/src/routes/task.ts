import { Router } from 'express';
import { taskController } from '../controllers/taskController';
import { planLimit } from '../middlewares/planLimit';

const router = Router();

router.post('/', planLimit('tasks'), taskController.create);
router.get('/:id', taskController.get);
router.get('/', taskController.list);
router.put('/:id', taskController.update);
router.delete('/:id', taskController.delete);

export default router;
