import { Request, Response, NextFunction } from 'express';
export declare class AuthController {
    static employeeLogin(req: Request, res: Response, next: NextFunction): Promise<void>;
    static adminLogin(req: Request, res: Response, next: NextFunction): Promise<void>;
    static refreshToken(req: Request, res: Response, next: NextFunction): Promise<void>;
    static logout(req: Request, res: Response, next: NextFunction): Promise<void>;
    static me(req: Request, res: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=auth.controller.d.ts.map