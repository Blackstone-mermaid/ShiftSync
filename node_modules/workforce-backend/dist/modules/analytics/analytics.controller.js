"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsController = void 0;
const analytics_service_1 = require("./analytics.service");
class AnalyticsController {
    static async getOverview(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const overview = await analytics_service_1.AnalyticsService.getOverview(organizationId);
            res.status(200).json({
                success: true,
                data: overview,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getWorkforceDistribution(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const distribution = await analytics_service_1.AnalyticsService.getWorkforceDistribution(organizationId);
            res.status(200).json({
                success: true,
                data: distribution,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getWorkloadDistribution(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const workload = await analytics_service_1.AnalyticsService.getWorkloadDistribution(organizationId);
            res.status(200).json({
                success: true,
                data: workload,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getProjectProgress(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const progress = await analytics_service_1.AnalyticsService.getProjectProgress(organizationId);
            res.status(200).json({
                success: true,
                data: progress,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getLeaveTrends(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { months } = req.query;
            const trends = await analytics_service_1.AnalyticsService.getLeaveTrends(organizationId, parseInt(months) || 6);
            res.status(200).json({
                success: true,
                data: trends,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getTaskCompletionTrends(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { months } = req.query;
            const trends = await analytics_service_1.AnalyticsService.getTaskCompletionTrends(organizationId, parseInt(months) || 6);
            res.status(200).json({
                success: true,
                data: trends,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getDepartmentCapacity(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const capacity = await analytics_service_1.AnalyticsService.getDepartmentCapacity(organizationId);
            res.status(200).json({
                success: true,
                data: capacity,
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.AnalyticsController = AnalyticsController;
//# sourceMappingURL=analytics.controller.js.map