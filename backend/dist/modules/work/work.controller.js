"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkController = void 0;
const work_service_1 = require("./work.service");
const errorHandler_1 = require("../../middleware/errorHandler");
class WorkController {
    static async createWorkItem(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const workData = req.body;
            const workItem = await work_service_1.WorkService.createWorkItem(organizationId, workData);
            res.status(201).json({
                success: true,
                data: workItem,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getWorkItems(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const filters = req.query;
            const result = await work_service_1.WorkService.getWorkItems(organizationId, filters);
            res.status(200).json({
                success: true,
                data: result.workItems,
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
    static async getWorkItemById(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            const workItem = await work_service_1.WorkService.getWorkItemById(organizationId, id);
            res.status(200).json({
                success: true,
                data: workItem,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async updateWorkItem(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            const updateData = req.body;
            const workItem = await work_service_1.WorkService.updateWorkItem(organizationId, id, updateData);
            res.status(200).json({
                success: true,
                data: workItem,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async deleteWorkItem(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            await work_service_1.WorkService.deleteWorkItem(organizationId, id);
            res.status(200).json({
                success: true,
                message: 'Work item deleted successfully',
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getMyWork(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const employeeId = req.user?.employeeId;
            if (!employeeId) {
                throw new errorHandler_1.AppError('Employee ID not found in token', 400);
            }
            const filters = req.query;
            const result = await work_service_1.WorkService.getMyWork(organizationId, employeeId, filters);
            res.status(200).json({
                success: true,
                data: result.workItems,
                total: result.total,
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.WorkController = WorkController;
//# sourceMappingURL=work.controller.js.map