import { Router } from 'express';
import { EmployeeController, upload } from './employee.controller';

const router = Router();

router.post('/', EmployeeController.createEmployee);
router.get('/', EmployeeController.getEmployees);
router.get('/:id', EmployeeController.getEmployeeById);
router.put('/:id', EmployeeController.updateEmployee);
router.delete('/:id', EmployeeController.deleteEmployee);
router.post('/import', upload.single('file'), EmployeeController.importEmployees);

export default router;
