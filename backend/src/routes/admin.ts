import { Router } from 'express';
import { adminController } from '../controllers/adminController';

const router = Router();

router.get('/metrics', adminController.metrics);
router.get('/billing', adminController.billing);

export default router;
