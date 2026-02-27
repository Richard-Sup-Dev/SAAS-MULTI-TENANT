import { Router } from 'express';
import { dashboardController } from '../controllers/dashboardController';

const router = Router();

router.get('/metrics', dashboardController.metrics);

export default router;
