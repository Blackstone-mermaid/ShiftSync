"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeaveController = void 0;
const leave_service_1 = require("./leave.service");
const errorHandler_1 = require("../../middleware/errorHandler");
class LeaveController {
    static async createLeaveRequest(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const leaveData = req.body;
            const employeeId = req.user?.employeeId;
            if (!employeeId) {
                throw new errorHandler_1.AppError('Employee ID not found in token', 400);
            }
            const leaveRequest = await leave_service_1.LeaveService.createLeaveRequest(organizationId, leaveData, employeeId);
            res.status(201).json({
                success: true,
                data: leaveRequest,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getLeaveRequests(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const filters = req.query;
            const result = await leave_service_1.LeaveService.getLeaveRequests(organizationId, filters);
            res.status(200).json({
                success: true,
                data: result.leaveRequests,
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
    static async approveLeaveRequest(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            const { comment } = req.body;
            const reviewerId = req.user?.id;
            if (!reviewerId) {
                throw new errorHandler_1.AppError('User ID not found in token', 400);
            }
            const leaveRequest = await leave_service_1.LeaveService.approveLeaveRequest(organizationId, id, reviewerId, comment);
            res.status(200).json({
                success: true,
                data: leaveRequest,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async rejectLeaveRequest(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            const { comment } = req.body;
            const reviewerId = req.user?.id;
            if (!reviewerId) {
                throw new errorHandler_1.AppError('User ID not found in token', 400);
            }
            const leaveRequest = await leave_service_1.LeaveService.rejectLeaveRequest(organizationId, id, reviewerId, comment);
            res.status(200).json({
                success: true,
                data: leaveRequest,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async cancelLeaveRequest(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            const employeeId = req.user?.employeeId;
            if (!employeeId) {
                throw new errorHandler_1.AppError('Employee ID not found in token', 400);
            }
            const leaveRequest = await leave_service_1.LeaveService.cancelLeaveRequest(organizationId, id, employeeId);
            res.status(200).json({
                success: true,
                data: leaveRequest,
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.LeaveController = LeaveController;
//# sourceMappingURL=leave.controller.js.map