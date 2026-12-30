import { Router } from 'express';
import { SchedulingController } from './scheduling.controller';

const router = Router();

router.post('/generate', SchedulingController.generateSchedule);
router.get('/', SchedulingController.getSchedules);
router.patch('/:id/publish', SchedulingController.publishSchedule);

export default router;
