"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProgressController = void 0;
const progress_service_1 = require("./progress.service");
const errorHandler_1 = require("../../middleware/errorHandler");
class ProgressController {
    static async submitProgress(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const progressData = req.body;
            const employeeId = req.user?.employeeId;
            if (!employeeId) {
                throw new errorHandler_1.AppError('Employee ID not found in token', 400);
            }
            const submission = await progress_service_1.ProgressService.submitProgress(organizationId, progressData, employeeId);
            res.status(201).json({
                success: true,
                data: submission,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getProgressSubmissions(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const filters = req.query;
            const result = await progress_service_1.ProgressService.getProgressSubmissions(organizationId, filters);
            res.status(200).json({
                success: true,
                data: result.submissions,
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
    static async approveProgress(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            const { comment } = req.body;
            const reviewerId = req.user?.id;
            if (!reviewerId) {
                throw new errorHandler_1.AppError('User ID not found in token', 400);
            }
            const submission = await progress_service_1.ProgressService.approveProgress(organizationId, id, reviewerId, comment);
            res.status(200).json({
                success: true,
                data: submission,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async rejectProgress(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            const { comment } = req.body;
            const reviewerId = req.user?.id;
            if (!reviewerId) {
                throw new errorHandler_1.AppError('User ID not found in token', 400);
            }
            const submission = await progress_service_1.ProgressService.rejectProgress(organizationId, id, reviewerId, comment);
            res.status(200).json({
                success: true,
                data: submission,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async requestClarification(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            const { comment } = req.body;
            const reviewerId = req.user?.id;
            if (!reviewerId) {
                throw new errorHandler_1.AppError('User ID not found in token', 400);
            }
            const submission = await progress_service_1.ProgressService.requestClarification(organizationId, id, reviewerId, comment);
            res.status(200).json({
                success: true,
                data: submission,
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.ProgressController = ProgressController;
//# sourceMappingURL=progress.controller.js.map