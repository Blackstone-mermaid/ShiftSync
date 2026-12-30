import { Request, Response, NextFunction } from 'express';
export declare class NotificationController {
    static list(req: Request, res: Response, next: NextFunction): Promise<void>;
    static markRead(req: Request, res: Response, next: NextFunction): Promise<void>;
    static markAllRead(req: Request, res: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=notification.controller.d.ts.map