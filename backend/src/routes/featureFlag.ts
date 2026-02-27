import { Router } from 'express';
import { featureFlagController } from '../controllers/featureFlagController';

const router = Router();

router.get('/', featureFlagController.get);
router.put('/', featureFlagController.update);

export default router;
