"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttendanceController = void 0;
const attendance_service_1 = require("./attendance.service");
const errorHandler_1 = require("../../middleware/errorHandler");
class AttendanceController {
    static async clockIn(req, res, next) {
        try {
            const employeeId = req.user?.employeeId;
            if (!employeeId)
                throw new errorHandler_1.AppError('Employee ID not found in token', 400);
            const record = await attendance_service_1.AttendanceService.clockIn(req.organizationId, employeeId, req.body.notes);
            res.status(201).json({ success: true, data: record });
        }
        catch (error) {
            next(error);
        }
    }
    static async clockOut(req, res, next) {
        try {
            const employeeId = req.user?.employeeId;
            if (!employeeId)
                throw new errorHandler_1.AppError('Employee ID not found in token', 400);
            const record = await attendance_service_1.AttendanceService.clockOut(req.organizationId, employeeId, req.body.notes);
            res.status(200).json({ success: true, data: record });
        }
        catch (error) {
            next(error);
        }
    }
    static async getRecords(req, res, next) {
        try {
            const result = await attendance_service_1.AttendanceService.getRecords(req.organizationId, req.query);
            res.status(200).json({ success: true, data: result.records, total: result.total });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.AttendanceController = AttendanceController;
//# sourceMappingURL=attendance.controller.js.map