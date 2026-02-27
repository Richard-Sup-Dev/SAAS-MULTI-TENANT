import { Router } from 'express';
import { whiteLabelController } from '../controllers/whiteLabelController';

const router = Router();

router.get('/', whiteLabelController.get);
router.put('/', whiteLabelController.update);

export default router;
