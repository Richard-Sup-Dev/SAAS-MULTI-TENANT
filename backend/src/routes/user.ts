
import { Router } from 'express';
import { userController } from '../controllers/userController';

import { requireRole } from '../middlewares/role';
import { planLimit } from '../middlewares/planLimit';
import { validateBody } from '../middlewares/validate';
import { userCreateSchema, userUpdateSchema } from '../schemas/userSchema';

const router = Router();

router.post('/', requireRole('ADMIN'), planLimit('users'), validateBody(userCreateSchema), userController.create);
router.get('/:id', userController.get);
router.get('/', userController.list);
router.put('/:id', requireRole('ADMIN'), validateBody(userUpdateSchema), userController.update);
router.delete('/:id', requireRole('ADMIN'), userController.delete);

export default router;
