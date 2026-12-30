export declare class ApprovalService {
    static getPendingApprovals(organizationId: string): Promise<{
        leaveRequests: any[];
        progressSubmissions: any[];
        counts: {
            leave: number;
            progress: number;
            total: number;
        };
    }>;
    static getUnassignedWorkItems(organizationId: string): Promise<any[]>;
}
//# sourceMappingURL=approval.service.d.ts.map