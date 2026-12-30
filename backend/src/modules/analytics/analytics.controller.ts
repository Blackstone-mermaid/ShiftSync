import { Request, Response, NextFunction } from 'express';
import { AnalyticsService } from './analytics.service';
import { AppError } from '../../middleware/errorHandler';

export class AnalyticsController {
  static async getOverview(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;

      const overview = await AnalyticsService.getOverview(organizationId);

      res.status(200).json({
        success: true,
        data: overview,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getWorkforceDistribution(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;

      const distribution = await AnalyticsService.getWorkforceDistribution(organizationId);

      res.status(200).json({
        success: true,
        data: distribution,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getWorkloadDistribution(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;

      const workload = await AnalyticsService.getWorkloadDistribution(organizationId);

      res.status(200).json({
        success: true,
        data: workload,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getProjectProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;

      const progress = await AnalyticsService.getProjectProgress(organizationId);

      res.status(200).json({
        success: true,
        data: progress,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getLeaveTrends(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { months } = req.query;

      const trends = await AnalyticsService.getLeaveTrends(
        organizationId,
        parseInt(months as string) || 6
      );

      res.status(200).json({
        success: true,
        data: trends,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getTaskCompletionTrends(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { months } = req.query;

      const trends = await AnalyticsService.getTaskCompletionTrends(
        organizationId,
        parseInt(months as string) || 6
      );

      res.status(200).json({
        success: true,
        data: trends,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getDepartmentCapacity(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;

      const capacity = await AnalyticsService.getDepartmentCapacity(organizationId);

      res.status(200).json({
        success: true,
        data: capacity,
      });
    } catch (error) {
      next(error);
    }
  }
}
