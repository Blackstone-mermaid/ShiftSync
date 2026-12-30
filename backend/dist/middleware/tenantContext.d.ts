import { Response, NextFunction } from 'express';
import { AuthRequest } from './authenticate';
export declare const tenantContext: (req: AuthRequest, res: Response, next: NextFunction) => void;
declare module 'express' {
    interface Request {
        organizationId?: string;
    }
}
//# sourceMappingURL=tenantContext.d.ts.map