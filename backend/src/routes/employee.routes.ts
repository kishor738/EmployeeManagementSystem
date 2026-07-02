import { Router } from 'express';
import authMiddleware from '../middleware/auth.middleware';
import { getProfile } from '../controllers/employee.controller';

const router = Router();

router.use(authMiddleware);
router.get('/me', getProfile);

export default router;
