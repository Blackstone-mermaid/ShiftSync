import { Request, Response, NextFunction } from 'express';
import { AttendanceService } from './attendance.service';
import { AppError } from '../../middleware/errorHandler';

export class AttendanceController {
  static async clockIn(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const employeeId = (req as any).user?.employeeId;
      if (!employeeId) throw new AppError('Employee ID not found in token', 400);
      const record = await AttendanceService.clockIn(req.organizationId!, employeeId, req.body.notes);
      res.status(201).json({ success: true, data: record });
    } catch (error) {
      next(error);
    }
  }

  static async clockOut(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const employeeId = (req as any).user?.employeeId;
      if (!employeeId) throw new AppError('Employee ID not found in token', 400);
      const record = await AttendanceService.clockOut(req.organizationId!, employeeId, req.body.notes);
      res.status(200).json({ success: true, data: record });
    } catch (error) {
      next(error);
    }
  }

  static async getRecords(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await AttendanceService.getRecords(req.organizationId!, req.query);
      res.status(200).json({ success: true, data: result.records, total: result.total });
    } catch (error) {
      next(error);
    }
  }
}
