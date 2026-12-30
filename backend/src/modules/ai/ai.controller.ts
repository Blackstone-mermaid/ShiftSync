import { Request, Response, NextFunction } from 'express';
import { AIService } from './ai.service';
import { AppError } from '../../middleware/errorHandler';

export class AIController {
  static async chat(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { message } = req.body;
      const user = (req as any).user;

      if (!message) {
        throw new AppError('Message is required', 400);
      }

      const response = await AIService.chat(message, {
        userId: user.id,
        employeeId: user.employeeId,
        organizationId: user.organizationId,
        role: user.role,
      });

      res.status(200).json({
        success: true,
        data: response,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getScheduleInsights(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { scheduleId } = req.params;

      const insights = await AIService.generateScheduleInsights(organizationId, scheduleId);

      res.status(200).json({
        success: true,
        data: insights,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getCapacityForecast(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { startDate, endDate } = req.query;

      if (!startDate || !endDate) {
        throw new AppError('Start date and end date are required', 400);
      }

      const forecast = await AIService.analyzeCapacityForecast(
        organizationId,
        startDate as string,
        endDate as string
      );

      res.status(200).json({
        success: true,
        data: forecast,
      });
    } catch (error) {
      next(error);
    }
  }
}
