import { Router } from 'express';
import { WorkController } from './work.controller';

const router = Router();

router.post('/', WorkController.createWorkItem);
router.get('/', WorkController.getWorkItems);
router.get('/my-work', WorkController.getMyWork);
router.get('/:id', WorkController.getWorkItemById);
router.put('/:id', WorkController.updateWorkItem);
router.delete('/:id', WorkController.deleteWorkItem);

export default router;
