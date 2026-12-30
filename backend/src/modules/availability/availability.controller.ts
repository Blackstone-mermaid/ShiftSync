import { Request, Response, NextFunction } from 'express';
import { AvailabilityService } from './availability.service';
import { AppError } from '../../middleware/errorHandler';

export class AvailabilityController {
  static async setAvailability(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const availabilityData = req.body;
      const employeeId = (req as any).user?.employeeId;

      if (!employeeId) {
        throw new AppError('Employee ID not found in token', 400);
      }

      const availability = await AvailabilityService.setAvailability(organizationId, availabilityData, employeeId);

      res.status(201).json({
        success: true,
        data: availability,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getAvailability(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const filters = req.query;

      const result = await AvailabilityService.getAvailability(organizationId, filters);

      res.status(200).json({
        success: true,
        data: result.availability,
        total: result.total,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateAvailability(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;
      const updateData = req.body;

      const availability = await AvailabilityService.updateAvailability(organizationId, id, updateData);

      res.status(200).json({
        success: true,
        data: availability,
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteAvailability(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;

      await AvailabilityService.deleteAvailability(organizationId, id);

      res.status(200).json({
        success: true,
        message: 'Availability deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }
}
