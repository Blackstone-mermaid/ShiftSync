import { Request, Response, NextFunction } from 'express';
import { WorkService } from './work.service';
import { AppError } from '../../middleware/errorHandler';

export class WorkController {
  static async createWorkItem(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const workData = req.body;

      const workItem = await WorkService.createWorkItem(organizationId, workData);

      res.status(201).json({
        success: true,
        data: workItem,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getWorkItems(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const filters = req.query;

      const result = await WorkService.getWorkItems(organizationId, filters);

      res.status(200).json({
        success: true,
        data: result.workItems,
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

  static async getWorkItemById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;

      const workItem = await WorkService.getWorkItemById(organizationId, id);

      res.status(200).json({
        success: true,
        data: workItem,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateWorkItem(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;
      const updateData = req.body;

      const workItem = await WorkService.updateWorkItem(organizationId, id, updateData);

      res.status(200).json({
        success: true,
        data: workItem,
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteWorkItem(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;

      await WorkService.deleteWorkItem(organizationId, id);

      res.status(200).json({
        success: true,
        message: 'Work item deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  static async getMyWork(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const employeeId = (req as any).user?.employeeId;

      if (!employeeId) {
        throw new AppError('Employee ID not found in token', 400);
      }

      const filters = req.query;
      const result = await WorkService.getMyWork(organizationId, employeeId, filters);

      res.status(200).json({
        success: true,
        data: result.workItems,
        total: result.total,
      });
    } catch (error) {
      next(error);
    }
  }
}
