"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectController = void 0;
const project_service_1 = require("./project.service");
class ProjectController {
    static async createProject(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const projectData = req.body;
            const project = await project_service_1.ProjectService.createProject(organizationId, projectData);
            res.status(201).json({
                success: true,
                data: project,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getProjects(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const filters = req.query;
            const result = await project_service_1.ProjectService.getProjects(organizationId, filters);
            res.status(200).json({
                success: true,
                data: result.projects,
                pagination: {
                    page: parseInt(filters.page) || 1,
                    limit: parseInt(filters.limit) || 10,
                    total: result.total,
                },
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getProjectById(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            const project = await project_service_1.ProjectService.getProjectById(organizationId, id);
            res.status(200).json({
                success: true,
                data: project,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async updateProject(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            const updateData = req.body;
            const project = await project_service_1.ProjectService.updateProject(organizationId, id, updateData);
            res.status(200).json({
                success: true,
                data: project,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async deleteProject(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            await project_service_1.ProjectService.deleteProject(organizationId, id);
            res.status(200).json({
                success: true,
                message: 'Project deleted successfully',
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async updateProgress(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            const { progress } = req.body;
            const project = await project_service_1.ProjectService.updateProjectProgress(organizationId, id, progress);
            res.status(200).json({
                success: true,
                data: project,
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.ProjectController = ProjectController;
//# sourceMappingURL=project.controller.js.map