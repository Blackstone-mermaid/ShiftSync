"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const employee_controller_1 = require("./employee.controller");
const router = (0, express_1.Router)();
router.post('/', employee_controller_1.EmployeeController.createEmployee);
router.get('/', employee_controller_1.EmployeeController.getEmployees);
router.get('/:id', employee_controller_1.EmployeeController.getEmployeeById);
router.put('/:id', employee_controller_1.EmployeeController.updateEmployee);
router.delete('/:id', employee_controller_1.EmployeeController.deleteEmployee);
router.post('/import', employee_controller_1.upload.single('file'), employee_controller_1.EmployeeController.importEmployees);
exports.default = router;
//# sourceMappingURL=employee.routes.js.map