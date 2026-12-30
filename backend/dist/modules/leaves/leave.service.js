"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeaveService = void 0;
const leave_model_1 = require("./leave.model");
const employee_model_1 = require("../employees/employee.model");
const availability_model_1 = require("../availability/availability.model");
const errorHandler_1 = require("../../middleware/errorHandler");
class LeaveService {
    static async createLeaveRequest(organizationId, leaveData, employeeId) {
        // Verify employee exists
        const employee = await employee_model_1.Employee.findOne({
            organizationId,
            _id: employeeId,
        });
        if (!employee) {
            throw new errorHandler_1.AppError('Employee not found', 404);
        }
        // Validate dates
        if (new Date(leaveData.startDate) > new Date(leaveData.endDate)) {
            throw new errorHandler_1.AppError('Start date must be before end date', 400);
        }
        const leaveRequest = await leave_model_1.LeaveRequest.create({
            organizationId,
            employeeId,
            ...leaveData,
        });
        return leaveRequest;
    }
    static async getLeaveRequests(organizationId, filters = {}) {
        const query = { organizationId };
        if (filters.employeeId) {
            query.employeeId = filters.employeeId;
        }
        if (filters.status) {
            query.status = filters.status;
        }
        if (filters.leaveType) {
            query.leaveType = filters.leaveType;
        }
        const page = parseInt(filters.page) || 1;
        const limit = parseInt(filters.limit) || 10;
        const skip = (page - 1) * limit;
        const leaveRequests = await leave_model_1.LeaveRequest.find(query)
            .populate('employeeId', 'firstName lastName employeeCode')
            .populate('reviewedBy', 'firstName lastName')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
        const total = await leave_model_1.LeaveRequest.countDocuments(query);
        return { leaveRequests, total };
    }
    static async approveLeaveRequest(organizationId, leaveRequestId, reviewerId, comment) {
        const leaveRequest = await leave_model_1.LeaveRequest.findOne({
            organizationId,
            _id: leaveRequestId,
        });
        if (!leaveRequest) {
            throw new errorHandler_1.AppError('Leave request not found', 404);
        }
        if (leaveRequest.status !== 'PENDING') {
            throw new errorHandler_1.AppError('Leave request has already been processed', 400);
        }
        leaveRequest.status = 'APPROVED';
        leaveRequest.reviewedBy = reviewerId;
        leaveRequest.reviewedAt = new Date();
        leaveRequest.reviewComment = comment;
        await leaveRequest.save();
        // Update employee availability
        const startDate = new Date(leaveRequest.startDate);
        const endDate = new Date(leaveRequest.endDate);
        const currentDate = new Date(startDate);
        while (currentDate <= endDate) {
            await availability_model_1.EmployeeAvailability.create({
                organizationId,
                employeeId: leaveRequest.employeeId,
                date: new Date(currentDate),
                startTime: '00:00',
                endTime: '23:59',
                status: 'ON_LEAVE',
                notes: 'Approved leave',
            });
            currentDate.setDate(currentDate.getDate() + 1);
        }
        return leaveRequest;
    }
    static async rejectLeaveRequest(organizationId, leaveRequestId, reviewerId, comment) {
        const leaveRequest = await leave_model_1.LeaveRequest.findOne({
            organizationId,
            _id: leaveRequestId,
        });
        if (!leaveRequest) {
            throw new errorHandler_1.AppError('Leave request not found', 404);
        }
        if (leaveRequest.status !== 'PENDING') {
            throw new errorHandler_1.AppError('Leave request has already been processed', 400);
        }
        leaveRequest.status = 'REJECTED';
        leaveRequest.reviewedBy = reviewerId;
        leaveRequest.reviewedAt = new Date();
        leaveRequest.reviewComment = comment;
        await leaveRequest.save();
        return leaveRequest;
    }
    static async cancelLeaveRequest(organizationId, leaveRequestId, employeeId) {
        const leaveRequest = await leave_model_1.LeaveRequest.findOne({
            organizationId,
            _id: leaveRequestId,
            employeeId,
        });
        if (!leaveRequest) {
            throw new errorHandler_1.AppError('Leave request not found', 404);
        }
        if (leaveRequest.status === 'APPROVED') {
            throw new errorHandler_1.AppError('Cannot cancel approved leave request', 400);
        }
        leaveRequest.status = 'CANCELLED';
        await leaveRequest.save();
        return leaveRequest;
    }
}
exports.LeaveService = LeaveService;
//# sourceMappingURL=leave.service.js.map