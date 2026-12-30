export declare class AnalyticsService {
    static getOverview(organizationId: string): Promise<any>;
    static getWorkforceDistribution(organizationId: string): Promise<any>;
    static getWorkloadDistribution(organizationId: string): Promise<any>;
    static getProjectProgress(organizationId: string): Promise<any>;
    static getLeaveTrends(organizationId: string, months?: number): Promise<any>;
    static getTaskCompletionTrends(organizationId: string, months?: number): Promise<any>;
    static getDepartmentCapacity(organizationId: string): Promise<any>;
}
//# sourceMappingURL=analytics.service.d.ts.map