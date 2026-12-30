"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DepartmentService = void 0;
const department_model_1 = require("./department.model");
const employee_model_1 = require("../employees/employee.model");
const errorHandler_1 = require("../../middleware/errorHandler");
class DepartmentService {
    static async createDepartment(organizationId, departmentData) {
        const department = await department_model_1.Department.create({
            organizationId,
            ...departmentData,
        });
        return department;
    }
    static async getDepartments(organizationId, filters = {}) {
        const query = { organizationId };
        if (filters.status) {
            query.status = filters.status;
        }
        const departments = await department_model_1.Department.find(query)
            .populate('headId', 'firstName lastName employeeCode')
            .sort({ name: 1 });
        const total = await department_model_1.Department.countDocuments(query);
        return { departments, total };
    }
    static async getDepartmentById(organizationId, departmentId) {
        const department = await department_model_1.Department.findOne({
            organizationId,
            _id: departmentId,
        }).populate('headId');
        if (!department) {
            throw new errorHandler_1.AppError('Department not found', 404);
        }
        return department;
    }
    static async updateDepartment(organizationId, departmentId, updateData) {
        const department = await department_model_1.Department.findOneAndUpdate({ organizationId, _id: departmentId }, updateData, { new: true, runValidators: true });
        if (!department) {
            throw new errorHandler_1.AppError('Department not found', 404);
        }
        return department;
    }
    static async deleteDepartment(organizationId, departmentId) {
        // Check if department has employees
        const employeeCount = await employee_model_1.Employee.countDocuments({
            organizationId,
            departmentId,
        });
        if (employeeCount > 0) {
            throw new errorHandler_1.AppError('Cannot delete department with assigned employees', 400);
        }
        const department = await department_model_1.Department.findOneAndDelete({
            organizationId,
            _id: departmentId,
        });
        if (!department) {
            throw new errorHandler_1.AppError('Department not found', 404);
        }
    }
}
exports.DepartmentService = DepartmentService;
//# sourceMappingURL=department.service.js.map