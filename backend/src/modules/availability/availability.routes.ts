import { Router } from 'express';
import { AvailabilityController } from './availability.controller';

const router = Router();

router.post('/', AvailabilityController.setAvailability);
router.get('/', AvailabilityController.getAvailability);
router.put('/:id', AvailabilityController.updateAvailability);
router.delete('/:id', AvailabilityController.deleteAvailability);

export default router;
