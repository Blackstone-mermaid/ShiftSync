import { Request, Response, NextFunction } from 'express';
export declare class DepartmentController {
    static createDepartment(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getDepartments(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getDepartmentById(req: Request, res: Response, next: NextFunction): Promise<void>;
    static updateDepartment(req: Request, res: Response, next: NextFunction): Promise<void>;
    static deleteDepartment(req: Request, res: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=department.controller.d.ts.map