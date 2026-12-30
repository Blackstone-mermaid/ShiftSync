import { Router } from 'express';
import { ApprovalController } from './approval.controller';

const router = Router();

router.get('/pending', ApprovalController.getPending);
router.get('/unassigned', ApprovalController.getUnassigned);

export default router;
