"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AvailabilityController = void 0;
const availability_service_1 = require("./availability.service");
const errorHandler_1 = require("../../middleware/errorHandler");
class AvailabilityController {
    static async setAvailability(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const availabilityData = req.body;
            const employeeId = req.user?.employeeId;
            if (!employeeId) {
                throw new errorHandler_1.AppError('Employee ID not found in token', 400);
            }
            const availability = await availability_service_1.AvailabilityService.setAvailability(organizationId, availabilityData, employeeId);
            res.status(201).json({
                success: true,
                data: availability,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getAvailability(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const filters = req.query;
            const result = await availability_service_1.AvailabilityService.getAvailability(organizationId, filters);
            res.status(200).json({
                success: true,
                data: result.availability,
                total: result.total,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async updateAvailability(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            const updateData = req.body;
            const availability = await availability_service_1.AvailabilityService.updateAvailability(organizationId, id, updateData);
            res.status(200).json({
                success: true,
                data: availability,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async deleteAvailability(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            await availability_service_1.AvailabilityService.deleteAvailability(organizationId, id);
            res.status(200).json({
                success: true,
                message: 'Availability deleted successfully',
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.AvailabilityController = AvailabilityController;
//# sourceMappingURL=availability.controller.js.map