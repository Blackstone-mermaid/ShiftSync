import { Request, Response, NextFunction } from 'express';
export declare class LeaveController {
    static createLeaveRequest(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getLeaveRequests(req: Request, res: Response, next: NextFunction): Promise<void>;
    static approveLeaveRequest(req: Request, res: Response, next: NextFunction): Promise<void>;
    static rejectLeaveRequest(req: Request, res: Response, next: NextFunction): Promise<void>;
    static cancelLeaveRequest(req: Request, res: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=leave.controller.d.ts.map