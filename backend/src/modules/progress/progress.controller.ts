import { Request, Response, NextFunction } from 'express';
import { ProgressService } from './progress.service';
import { AppError } from '../../middleware/errorHandler';

export class ProgressController {
  static async submitProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const progressData = req.body;
      const employeeId = (req as any).user?.employeeId;

      if (!employeeId) {
        throw new AppError('Employee ID not found in token', 400);
      }

      const submission = await ProgressService.submitProgress(organizationId, progressData, employeeId);

      res.status(201).json({
        success: true,
        data: submission,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getProgressSubmissions(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const filters = req.query;

      const result = await ProgressService.getProgressSubmissions(organizationId, filters);

      res.status(200).json({
        success: true,
        data: result.submissions,
        pagination: {
          page: parseInt(filters.page as string) || 1,
          limit: parseInt(filters.limit as string) || 10,
          total: result.total,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  static async approveProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;
      const { comment } = req.body;
      const reviewerId = (req as any).user?.id;

      if (!reviewerId) {
        throw new AppError('User ID not found in token', 400);
      }

      const submission = await ProgressService.approveProgress(organizationId, id, reviewerId, comment);

      res.status(200).json({
        success: true,
        data: submission,
      });
    } catch (error) {
      next(error);
    }
  }

  static async rejectProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;
      const { comment } = req.body;
      const reviewerId = (req as any).user?.id;

      if (!reviewerId) {
        throw new AppError('User ID not found in token', 400);
      }

      const submission = await ProgressService.rejectProgress(organizationId, id, reviewerId, comment);

      res.status(200).json({
        success: true,
        data: submission,
      });
    } catch (error) {
      next(error);
    }
  }

  static async requestClarification(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;
      const { comment } = req.body;
      const reviewerId = (req as any).user?.id;

      if (!reviewerId) {
        throw new AppError('User ID not found in token', 400);
      }

      const submission = await ProgressService.requestClarification(organizationId, id, reviewerId, comment);

      res.status(200).json({
        success: true,
        data: submission,
      });
    } catch (error) {
      next(error);
    }
  }
}
