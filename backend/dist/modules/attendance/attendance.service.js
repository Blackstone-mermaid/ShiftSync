"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttendanceService = void 0;
const attendance_model_1 = require("./attendance.model");
const employee_model_1 = require("../employees/employee.model");
const errorHandler_1 = require("../../middleware/errorHandler");
class AttendanceService {
    static async clockIn(organizationId, employeeId, notes) {
        const employee = await employee_model_1.Employee.findOne({ organizationId, _id: employeeId });
        if (!employee)
            throw new errorHandler_1.AppError('Employee not found', 404);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        let record = await attendance_model_1.AttendanceRecord.findOne({ organizationId, employeeId, date: today });
        if (!record) {
            record = await attendance_model_1.AttendanceRecord.create({
                organizationId,
                employeeId,
                date: today,
                clockIn: new Date(),
                status: 'PRESENT',
                notes,
            });
        }
        else {
            if (record.clockIn)
                throw new errorHandler_1.AppError('Already clocked in', 400);
            record.clockIn = new Date();
            record.status = 'PRESENT';
            await record.save();
        }
        return record;
    }
    static async clockOut(organizationId, employeeId, notes) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const record = await attendance_model_1.AttendanceRecord.findOne({ organizationId, employeeId, date: today });
        if (!record)
            throw new errorHandler_1.AppError('No clock-in found for today', 404);
        if (!record.clockIn)
            throw new errorHandler_1.AppError('Not clocked in yet', 400);
        if (record.clockOut)
            throw new errorHandler_1.AppError('Already clocked out', 400);
        record.clockOut = new Date();
        if (record.clockIn) {
            record.totalHours =
                (record.clockOut.getTime() - record.clockIn.getTime()) / (1000 * 60 * 60);
        }
        if (notes)
            record.notes = notes;
        await record.save();
        return record;
    }
    static async getRecords(organizationId, filters = {}) {
        const query = { organizationId };
        if (filters.employeeId)
            query.employeeId = filters.employeeId;
        if (filters.status)
            query.status = filters.status;
        if (filters.startDate && filters.endDate) {
            query.date = { $gte: new Date(filters.startDate), $lte: new Date(filters.endDate) };
        }
        const page = parseInt(filters.page) || 1;
        const limit = parseInt(filters.limit) || 20;
        const skip = (page - 1) * limit;
        const records = await attendance_model_1.AttendanceRecord.find(query)
            .populate('employeeId', 'firstName lastName employeeCode')
            .sort({ date: -1 })
            .skip(skip)
            .limit(limit);
        const total = await attendance_model_1.AttendanceRecord.countDocuments(query);
        return { records, total };
    }
}
exports.AttendanceService = AttendanceService;
//# sourceMappingURL=attendance.service.js.map