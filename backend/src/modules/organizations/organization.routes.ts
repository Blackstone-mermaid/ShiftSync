import { Router } from 'express';
import { OrganizationController } from './organization.controller';

const router = Router();

router.post('/', OrganizationController.create);
router.get('/:id', OrganizationController.getById);
router.patch('/:id', OrganizationController.update);

export default router;
