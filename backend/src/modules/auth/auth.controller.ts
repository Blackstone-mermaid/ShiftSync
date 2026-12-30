import { Request, Response, NextFunction } from 'express';
import { AuthService } from './auth.service';
import { AppError } from '../../middleware/errorHandler';

export class AuthController {
  static async employeeLogin(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { employeeCode, email, password } = req.body;

      if (!employeeCode || !email || !password) {
        throw new AppError('Employee code, email, and password are required', 400);
      }

      const result = await AuthService.employeeLogin(employeeCode, email, password);

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  static async adminLogin(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { adminId, email, password, role } = req.body;

      if (!adminId || !email || !password) {
        throw new AppError('Admin ID, email, and password are required', 400);
      }

      const result = await AuthService.adminLogin(adminId, email, password, role);

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  static async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { organizationName, name, email, password } = req.body;
      if (!organizationName || !name || !email || !password) {
        throw new AppError('Organization name, your name, email, and password are required', 400);
      }
      if (password.length < 8) {
        throw new AppError('Password must be at least 8 characters', 400);
      }
      const result = await AuthService.register({ organizationName, name, email, password });
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  static async refreshToken(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        throw new AppError('Refresh token is required', 400);
      }

      const result = await AuthService.refreshToken(refreshToken);

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  static async logout(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = (req as any).user?.id;

      if (!userId) {
        throw new AppError('User not authenticated', 401);
      }

      await AuthService.logout(userId);

      res.status(200).json({
        success: true,
        message: 'Logged out successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  static async me(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = (req as any).user;

      res.status(200).json({
        success: true,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }
}
