import { Request, Response, NextFunction } from 'express';
export declare class ProgressController {
    static submitProgress(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getProgressSubmissions(req: Request, res: Response, next: NextFunction): Promise<void>;
    static approveProgress(req: Request, res: Response, next: NextFunction): Promise<void>;
    static rejectProgress(req: Request, res: Response, next: NextFunction): Promise<void>;
    static requestClarification(req: Request, res: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=progress.controller.d.ts.map