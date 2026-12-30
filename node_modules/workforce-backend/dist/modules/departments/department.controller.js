"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DepartmentController = void 0;
const department_service_1 = require("./department.service");
class DepartmentController {
    static async createDepartment(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const departmentData = req.body;
            const department = await department_service_1.DepartmentService.createDepartment(organizationId, departmentData);
            res.status(201).json({
                success: true,
                data: department,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getDepartments(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const filters = req.query;
            const result = await department_service_1.DepartmentService.getDepartments(organizationId, filters);
            res.status(200).json({
                success: true,
                data: result.departments,
                total: result.total,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getDepartmentById(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            const department = await department_service_1.DepartmentService.getDepartmentById(organizationId, id);
            res.status(200).json({
                success: true,
                data: department,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async updateDepartment(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            const updateData = req.body;
            const department = await department_service_1.DepartmentService.updateDepartment(organizationId, id, updateData);
            res.status(200).json({
                success: true,
                data: department,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async deleteDepartment(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            await department_service_1.DepartmentService.deleteDepartment(organizationId, id);
            res.status(200).json({
                success: true,
                message: 'Department deleted successfully',
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.DepartmentController = DepartmentController;
//# sourceMappingURL=department.controller.js.map