import { Router } from 'express';
import authMiddleware from '../middleware/auth.middleware';
import { createLeave, getLeaves, getLeaveById, updateLeave, deleteLeave } from '../controllers/leave.controller';

const router = Router();

router.use(authMiddleware);
router.post('/', createLeave);
router.get('/', getLeaves);
router.get('/:id', getLeaveById);
router.put('/:id', updateLeave);
router.delete('/:id', deleteLeave);

export default router;
