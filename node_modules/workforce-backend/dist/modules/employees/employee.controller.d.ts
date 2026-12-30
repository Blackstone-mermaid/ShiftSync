import { Request, Response, NextFunction } from 'express';
import multer from 'multer';
declare const upload: multer.Multer;
export declare class EmployeeController {
    static createEmployee(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getEmployees(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getEmployeeById(req: Request, res: Response, next: NextFunction): Promise<void>;
    static updateEmployee(req: Request, res: Response, next: NextFunction): Promise<void>;
    static deleteEmployee(req: Request, res: Response, next: NextFunction): Promise<void>;
    static importEmployees(req: Request, res: Response, next: NextFunction): Promise<void>;
    static exportCSV(req: Request, res: Response, next: NextFunction): void;
}
export { upload };
//# sourceMappingURL=employee.controller.d.ts.map