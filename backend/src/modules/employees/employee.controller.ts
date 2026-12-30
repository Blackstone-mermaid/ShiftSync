import { Request, Response, NextFunction } from 'express';
import { EmployeeService } from './employee.service';
import { AppError } from '../../middleware/errorHandler';
import multer from 'multer';
import path from 'path';

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'text/csv' || file.originalname.endsWith('.csv')) {
      cb(null, true);
    } else {
      cb(new AppError('Only CSV files are allowed', 400));
    }
  },
});

export class EmployeeController {
  static async createEmployee(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const employeeData = req.body;

      const employee = await EmployeeService.createEmployee(organizationId, employeeData);

      res.status(201).json({
        success: true,
        data: employee,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getEmployees(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const filters = req.query;

      const result = await EmployeeService.getEmployees(organizationId, filters);

      res.status(200).json({
        success: true,
        data: result.employees,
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

  static async getEmployeeById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;

      const employee = await EmployeeService.getEmployeeById(organizationId, id);

      res.status(200).json({
        success: true,
        data: employee,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateEmployee(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;
      const updateData = req.body;

      const employee = await EmployeeService.updateEmployee(organizationId, id, updateData);

      res.status(200).json({
        success: true,
        data: employee,
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteEmployee(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;

      await EmployeeService.deleteEmployee(organizationId, id);

      res.status(200).json({
        success: true,
        message: 'Employee deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  static async importEmployees(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const file = req.file;

      if (!file) {
        throw new AppError('No file uploaded', 400);
      }

      const result = await EmployeeService.importEmployeesFromCSV(organizationId, file.path);

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  static exportCSV(req: Request, res: Response, next: NextFunction): void {
    upload.single('file')(req, res, next);
  }
}

export { upload };
