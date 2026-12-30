import { Request, Response, NextFunction } from 'express';
export declare class WorkController {
    static createWorkItem(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getWorkItems(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getWorkItemById(req: Request, res: Response, next: NextFunction): Promise<void>;
    static updateWorkItem(req: Request, res: Response, next: NextFunction): Promise<void>;
    static deleteWorkItem(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getMyWork(req: Request, res: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=work.controller.d.ts.map