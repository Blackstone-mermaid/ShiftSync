"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchedulingController = void 0;
const scheduling_service_1 = require("./scheduling.service");
const errorHandler_1 = require("../../middleware/errorHandler");
class SchedulingController {
    static async generateSchedule(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const scheduleData = req.body;
            const userId = req.user?.id;
            if (!userId) {
                throw new errorHandler_1.AppError('User ID not found in token', 400);
            }
            const schedule = await scheduling_service_1.SchedulingService.generateSchedule(organizationId, scheduleData, userId);
            res.status(201).json({
                success: true,
                data: schedule,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getSchedules(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const schedules = await scheduling_service_1.SchedulingService.getSchedules(organizationId);
            res.status(200).json({
                success: true,
                data: schedules,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async publishSchedule(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            const userId = req.user?.id;
            if (!userId) {
                throw new errorHandler_1.AppError('User ID not found in token', 400);
            }
            const schedule = await scheduling_service_1.SchedulingService.publishSchedule(organizationId, id, userId);
            res.status(200).json({
                success: true,
                data: schedule,
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.SchedulingController = SchedulingController;
//# sourceMappingURL=scheduling.controller.js.map