import { Router } from 'express';
import { LeaveController } from './leave.controller';

const router = Router();

router.post('/', LeaveController.createLeaveRequest);
router.get('/', LeaveController.getLeaveRequests);
router.patch('/:id/approve', LeaveController.approveLeaveRequest);
router.patch('/:id/reject', LeaveController.rejectLeaveRequest);
router.patch('/:id/cancel', LeaveController.cancelLeaveRequest);

export default router;
