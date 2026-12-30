import { Request, Response, NextFunction } from 'express';
export declare class SchedulingController {
    static generateSchedule(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getSchedules(req: Request, res: Response, next: NextFunction): Promise<void>;
    static publishSchedule(req: Request, res: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=scheduling.controller.d.ts.map