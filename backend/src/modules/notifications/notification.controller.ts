import { Request, Response, NextFunction } from 'express';
import { NotificationService } from './notification.service';

export class NotificationController {
  static async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = (req as any).user;
      const notifications = await NotificationService.getForUser(req.organizationId!, {
        userId: user?.id,
        employeeId: user?.employeeId,
      });
      res.status(200).json({ success: true, data: notifications });
    } catch (error) {
      next(error);
    }
  }

  static async markRead(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const notification = await NotificationService.markRead(req.organizationId!, req.params.id);
      res.status(200).json({ success: true, data: notification });
    } catch (error) {
      next(error);
    }
  }

  static async markAllRead(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = (req as any).user;
      await NotificationService.markAllRead(req.organizationId!, {
        userId: user?.id,
        employeeId: user?.employeeId,
      });
      res.status(200).json({ success: true });
    } catch (error) {
      next(error);
    }
  }
}
