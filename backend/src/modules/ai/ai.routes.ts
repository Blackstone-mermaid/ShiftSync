import { Router } from 'express';
import { AIController } from './ai.controller';

const router = Router();

router.post('/chat', AIController.chat);
router.get('/schedule/:scheduleId/insights', AIController.getScheduleInsights);
router.get('/capacity-forecast', AIController.getCapacityForecast);

export default router;
