import { Request, Response, NextFunction } from 'express';
export declare class AnalyticsController {
    static getOverview(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getWorkforceDistribution(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getWorkloadDistribution(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getProjectProgress(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getLeaveTrends(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getTaskCompletionTrends(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getDepartmentCapacity(req: Request, res: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=analytics.controller.d.ts.map