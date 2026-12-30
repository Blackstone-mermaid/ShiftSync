import { Request, Response, NextFunction } from 'express';
import { SchedulingService } from './scheduling.service';
import { AppError } from '../../middleware/errorHandler';

export class SchedulingController {
  static async generateSchedule(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const scheduleData = req.body;
      const userId = (req as any).user?.id;

      if (!userId) {
        throw new AppError('User ID not found in token', 400);
      }

      const schedule = await SchedulingService.generateSchedule(organizationId, scheduleData, userId);

      res.status(201).json({
        success: true,
        data: schedule,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getSchedules(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;

      const schedules = await SchedulingService.getSchedules(organizationId);

      res.status(200).json({
        success: true,
        data: schedules,
      });
    } catch (error) {
      next(error);
    }
  }

  static async publishSchedule(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;
      const userId = (req as any).user?.id;

      if (!userId) {
        throw new AppError('User ID not found in token', 400);
      }

      const schedule = await SchedulingService.publishSchedule(organizationId, id, userId);

      res.status(200).json({
        success: true,
        data: schedule,
      });
    } catch (error) {
      next(error);
    }
  }
}
