import { Request, Response, NextFunction } from 'express';
import { DepartmentService } from './department.service';
import { AppError } from '../../middleware/errorHandler';

export class DepartmentController {
  static async createDepartment(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const departmentData = req.body;

      const department = await DepartmentService.createDepartment(organizationId, departmentData);

      res.status(201).json({
        success: true,
        data: department,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getDepartments(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const filters = req.query;

      const result = await DepartmentService.getDepartments(organizationId, filters);

      res.status(200).json({
        success: true,
        data: result.departments,
        total: result.total,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getDepartmentById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;

      const department = await DepartmentService.getDepartmentById(organizationId, id);

      res.status(200).json({
        success: true,
        data: department,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateDepartment(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;
      const updateData = req.body;

      const department = await DepartmentService.updateDepartment(organizationId, id, updateData);

      res.status(200).json({
        success: true,
        data: department,
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteDepartment(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;

      await DepartmentService.deleteDepartment(organizationId, id);

      res.status(200).json({
        success: true,
        message: 'Department deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }
}
