import { Router } from 'express';
import authMiddleware from '../middleware/auth.middleware';
import roleMiddleware from '../middleware/role.middleware';
import { getPendingLeaves, approveLeave, rejectLeave, getEmployees, getEmployeeHistory } from '../controllers/manager.controller';

const router = Router();

router.use(authMiddleware, roleMiddleware('manager'));
router.get('/pending', getPendingLeaves);
router.put('/approve/:id', approveLeave);
router.put('/reject/:id', rejectLeave);
router.get('/employees', getEmployees);
router.get('/history/:id', getEmployeeHistory);

export default router;
