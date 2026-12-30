import { ILeaveRequest } from './leave.model';
export declare class LeaveService {
    static createLeaveRequest(organizationId: string, leaveData: any, employeeId: string): Promise<ILeaveRequest>;
    static getLeaveRequests(organizationId: string, filters?: any): Promise<{
        leaveRequests: ILeaveRequest[];
        total: number;
    }>;
    static approveLeaveRequest(organizationId: string, leaveRequestId: string, reviewerId: string, comment?: string): Promise<ILeaveRequest>;
    static rejectLeaveRequest(organizationId: string, leaveRequestId: string, reviewerId: string, comment?: string): Promise<ILeaveRequest>;
    static cancelLeaveRequest(organizationId: string, leaveRequestId: string, employeeId: string): Promise<ILeaveRequest>;
}
//# sourceMappingURL=leave.service.d.ts.map