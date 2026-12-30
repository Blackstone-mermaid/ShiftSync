import { Router } from 'express';
import { DepartmentController } from './department.controller';

const router = Router();

router.post('/', DepartmentController.createDepartment);
router.get('/', DepartmentController.getDepartments);
router.get('/:id', DepartmentController.getDepartmentById);
router.put('/:id', DepartmentController.updateDepartment);
router.delete('/:id', DepartmentController.deleteDepartment);

export default router;
