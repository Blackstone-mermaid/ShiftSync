import { Request, Response, NextFunction } from 'express';
export declare class AttendanceController {
    static clockIn(req: Request, res: Response, next: NextFunction): Promise<void>;
    static clockOut(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getRecords(req: Request, res: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=attendance.controller.d.ts.map