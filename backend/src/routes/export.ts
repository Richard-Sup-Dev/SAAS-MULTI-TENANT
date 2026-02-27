import { Router } from 'express';
import { exportController } from '../controllers/exportController';

const router = Router();

router.get('/logs/csv', exportController.logsCsv);
router.get('/logs/summary', exportController.reportSummary);

export default router;
