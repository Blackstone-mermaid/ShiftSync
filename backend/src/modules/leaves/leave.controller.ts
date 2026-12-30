import { Request, Response, NextFunction } from 'express';
import { LeaveService } from './leave.service';
import { AppError } from '../../middleware/errorHandler';

export class LeaveController {
  static async createLeaveRequest(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const leaveData = req.body;
      const employeeId = (req as any).user?.employeeId;

      if (!employeeId) {
        throw new AppError('Employee ID not found in token', 400);
      }

      const leaveRequest = await LeaveService.createLeaveRequest(organizationId, leaveData, employeeId);

      res.status(201).json({
        success: true,
        data: leaveRequest,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getLeaveRequests(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const filters = req.query;

      const result = await LeaveService.getLeaveRequests(organizationId, filters);

      res.status(200).json({
        success: true,
        data: result.leaveRequests,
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

  static async approveLeaveRequest(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;
      const { comment } = req.body;
      const reviewerId = (req as any).user?.id;

      if (!reviewerId) {
        throw new AppError('User ID not found in token', 400);
      }

      const leaveRequest = await LeaveService.approveLeaveRequest(organizationId, id, reviewerId, comment);

      res.status(200).json({
        success: true,
        data: leaveRequest,
      });
    } catch (error) {
      next(error);
    }
  }

  static async rejectLeaveRequest(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;
      const { comment } = req.body;
      const reviewerId = (req as any).user?.id;

      if (!reviewerId) {
        throw new AppError('User ID not found in token', 400);
      }

      const leaveRequest = await LeaveService.rejectLeaveRequest(organizationId, id, reviewerId, comment);

      res.status(200).json({
        success: true,
        data: leaveRequest,
      });
    } catch (error) {
      next(error);
    }
  }

  static async cancelLeaveRequest(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;
      const employeeId = (req as any).user?.employeeId;

      if (!employeeId) {
        throw new AppError('Employee ID not found in token', 400);
      }

      const leaveRequest = await LeaveService.cancelLeaveRequest(organizationId, id, employeeId);

      res.status(200).json({
        success: true,
        data: leaveRequest,
      });
    } catch (error) {
      next(error);
    }
  }
}
