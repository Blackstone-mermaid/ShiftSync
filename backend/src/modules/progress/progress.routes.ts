import { Router } from 'express';
import { ProgressController } from './progress.controller';

const router = Router();

router.post('/', ProgressController.submitProgress);
router.get('/', ProgressController.getProgressSubmissions);
router.patch('/:id/approve', ProgressController.approveProgress);
router.patch('/:id/reject', ProgressController.rejectProgress);
router.patch('/:id/clarification', ProgressController.requestClarification);

export default router;
