import { Router } from 'express';
import { AttendanceController } from './attendance.controller';

const router = Router();

router.post('/clock-in', AttendanceController.clockIn);
router.post('/clock-out', AttendanceController.clockOut);
router.get('/', AttendanceController.getRecords);

export default router;
