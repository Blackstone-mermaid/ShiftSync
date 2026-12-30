import { Router } from 'express';
import { ProjectController } from './project.controller';

const router = Router();

router.post('/', ProjectController.createProject);
router.get('/', ProjectController.getProjects);
router.get('/:id', ProjectController.getProjectById);
router.put('/:id', ProjectController.updateProject);
router.delete('/:id', ProjectController.deleteProject);
router.patch('/:id/progress', ProjectController.updateProgress);

export default router;
