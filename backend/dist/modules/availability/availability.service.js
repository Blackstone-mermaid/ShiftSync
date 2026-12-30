"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AvailabilityService = void 0;
const availability_model_1 = require("./availability.model");
const employee_model_1 = require("../employees/employee.model");
const errorHandler_1 = require("../../middleware/errorHandler");
class AvailabilityService {
    static async setAvailability(organizationId, availabilityData, employeeId) {
        const employee = await employee_model_1.Employee.findOne({
            organizationId,
            _id: employeeId,
        });
        if (!employee) {
            throw new errorHandler_1.AppError('Employee not found', 404);
        }
        const availability = await availability_model_1.EmployeeAvailability.create({
            organizationId,
            employeeId,
            ...availabilityData,
        });
        return availability;
    }
    static async getAvailability(organizationId, filters = {}) {
        const query = { organizationId };
        if (filters.employeeId) {
            query.employeeId = filters.employeeId;
        }
        if (filters.startDate && filters.endDate) {
            query.date = {
                $gte: new Date(filters.startDate),
                $lte: new Date(filters.endDate),
            };
        }
        const availability = await availability_model_1.EmployeeAvailability.find(query)
            .populate('employeeId', 'firstName lastName employeeCode')
            .sort({ date: 1 });
        const total = await availability_model_1.EmployeeAvailability.countDocuments(query);
        return { availability, total };
    }
    static async updateAvailability(organizationId, availabilityId, updateData) {
        const availability = await availability_model_1.EmployeeAvailability.findOneAndUpdate({ organizationId, _id: availabilityId }, updateData, { new: true, runValidators: true });
        if (!availability) {
            throw new errorHandler_1.AppError('Availability not found', 404);
        }
        return availability;
    }
    static async deleteAvailability(organizationId, availabilityId) {
        const availability = await availability_model_1.EmployeeAvailability.findOneAndDelete({
            organizationId,
            _id: availabilityId,
        });
        if (!availability) {
            throw new errorHandler_1.AppError('Availability not found', 404);
        }
    }
}
exports.AvailabilityService = AvailabilityService;
//# sourceMappingURL=availability.service.js.map