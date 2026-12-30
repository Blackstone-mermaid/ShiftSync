"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const analytics_controller_1 = require("./analytics.controller");
const router = (0, express_1.Router)();
router.get('/overview', analytics_controller_1.AnalyticsController.getOverview);
router.get('/workforce-distribution', analytics_controller_1.AnalyticsController.getWorkforceDistribution);
router.get('/workload-distribution', analytics_controller_1.AnalyticsController.getWorkloadDistribution);
router.get('/project-progress', analytics_controller_1.AnalyticsController.getProjectProgress);
router.get('/leave-trends', analytics_controller_1.AnalyticsController.getLeaveTrends);
router.get('/task-completion-trends', analytics_controller_1.AnalyticsController.getTaskCompletionTrends);
router.get('/department-capacity', analytics_controller_1.AnalyticsController.getDepartmentCapacity);
exports.default = router;
//# sourceMappingURL=analytics.routes.js.map