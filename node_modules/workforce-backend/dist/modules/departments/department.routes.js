"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const department_controller_1 = require("./department.controller");
const router = (0, express_1.Router)();
router.post('/', department_controller_1.DepartmentController.createDepartment);
router.get('/', department_controller_1.DepartmentController.getDepartments);
router.get('/:id', department_controller_1.DepartmentController.getDepartmentById);
router.put('/:id', department_controller_1.DepartmentController.updateDepartment);
router.delete('/:id', department_controller_1.DepartmentController.deleteDepartment);
exports.default = router;
//# sourceMappingURL=department.routes.js.map