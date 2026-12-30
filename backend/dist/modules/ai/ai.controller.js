"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AIController = void 0;
const ai_service_1 = require("./ai.service");
const errorHandler_1 = require("../../middleware/errorHandler");
class AIController {
    static async chat(req, res, next) {
        try {
            const { message } = req.body;
            const user = req.user;
            if (!message) {
                throw new errorHandler_1.AppError('Message is required', 400);
            }
            const response = await ai_service_1.AIService.chat(message, {
                userId: user.id,
                employeeId: user.employeeId,
                organizationId: user.organizationId,
                role: user.role,
            });
            res.status(200).json({
                success: true,
                data: response,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getScheduleInsights(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { scheduleId } = req.params;
            const insights = await ai_service_1.AIService.generateScheduleInsights(organizationId, scheduleId);
            res.status(200).json({
                success: true,
                data: insights,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getCapacityForecast(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { startDate, endDate } = req.query;
            if (!startDate || !endDate) {
                throw new errorHandler_1.AppError('Start date and end date are required', 400);
            }
            const forecast = await ai_service_1.AIService.analyzeCapacityForecast(organizationId, startDate, endDate);
            res.status(200).json({
                success: true,
                data: forecast,
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.AIController = AIController;
//# sourceMappingURL=ai.controller.js.map