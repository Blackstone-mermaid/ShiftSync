"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectService = void 0;
const project_model_1 = require("./project.model");
const department_model_1 = require("../departments/department.model");
const employee_model_1 = require("../employees/employee.model");
const errorHandler_1 = require("../../middleware/errorHandler");
class ProjectService {
    static async createProject(organizationId, projectData) {
        // Verify department exists
        const department = await department_model_1.Department.findOne({
            organizationId,
            _id: projectData.departmentId,
        });
        if (!department) {
            throw new errorHandler_1.AppError('Department not found', 404);
        }
        // Verify manager exists
        const manager = await employee_model_1.Employee.findOne({
            organizationId,
            _id: projectData.managerId,
        });
        if (!manager) {
            throw new errorHandler_1.AppError('Manager not found', 404);
        }
        const project = await project_model_1.Project.create({
            organizationId,
            ...projectData,
        });
        return project;
    }
    static async getProjects(organizationId, filters = {}) {
        const query = { organizationId };
        if (filters.departmentId) {
            query.departmentId = filters.departmentId;
        }
        if (filters.status) {
            query.status = filters.status;
        }
        if (filters.managerId) {
            query.managerId = filters.managerId;
        }
        if (filters.search) {
            query.$or = [
                { name: { $regex: filters.search, $options: 'i' } },
                { code: { $regex: filters.search, $options: 'i' } },
            ];
        }
        const page = parseInt(filters.page) || 1;
        const limit = parseInt(filters.limit) || 10;
        const skip = (page - 1) * limit;
        const projects = await project_model_1.Project.find(query)
            .populate('departmentId', 'name code')
            .populate('managerId', 'firstName lastName employeeCode')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
        const total = await project_model_1.Project.countDocuments(query);
        return { projects, total };
    }
    static async getProjectById(organizationId, projectId) {
        const project = await project_model_1.Project.findOne({
            organizationId,
            _id: projectId,
        })
            .populate('departmentId')
            .populate('managerId', 'firstName lastName employeeCode');
        if (!project) {
            throw new errorHandler_1.AppError('Project not found', 404);
        }
        return project;
    }
    static async updateProject(organizationId, projectId, updateData) {
        const project = await project_model_1.Project.findOneAndUpdate({ organizationId, _id: projectId }, updateData, { new: true, runValidators: true }).populate('departmentId');
        if (!project) {
            throw new errorHandler_1.AppError('Project not found', 404);
        }
        return project;
    }
    static async deleteProject(organizationId, projectId) {
        const project = await project_model_1.Project.findOneAndDelete({
            organizationId,
            _id: projectId,
        });
        if (!project) {
            throw new errorHandler_1.AppError('Project not found', 404);
        }
    }
    static async updateProjectProgress(organizationId, projectId, progress) {
        if (progress < 0 || progress > 100) {
            throw new errorHandler_1.AppError('Progress must be between 0 and 100', 400);
        }
        const project = await project_model_1.Project.findOneAndUpdate({ organizationId, _id: projectId }, { progress }, { new: true });
        if (!project) {
            throw new errorHandler_1.AppError('Project not found', 404);
        }
        return project;
    }
}
exports.ProjectService = ProjectService;
//# sourceMappingURL=project.service.js.map