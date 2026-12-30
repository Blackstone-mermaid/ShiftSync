import { Router } from 'express';
import { AnalyticsController } from './analytics.controller';

const router = Router();

router.get('/overview', AnalyticsController.getOverview);
router.get('/workforce-distribution', AnalyticsController.getWorkforceDistribution);
router.get('/workload-distribution', AnalyticsController.getWorkloadDistribution);
router.get('/project-progress', AnalyticsController.getProjectProgress);
router.get('/leave-trends', AnalyticsController.getLeaveTrends);
router.get('/task-completion-trends', AnalyticsController.getTaskCompletionTrends);
router.get('/department-capacity', AnalyticsController.getDepartmentCapacity);

export default router;
