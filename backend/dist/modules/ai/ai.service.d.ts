export declare class AIService {
    private static pythonServiceUrl;
    static chat(message: string, context: {
        userId: string;
        employeeId?: string;
        organizationId: string;
        role: string;
    }): Promise<{
        response: string;
        sources?: string[];
    }>;
    static generateScheduleInsights(organizationId: string, scheduleId: string): Promise<{
        insights: string[];
        recommendations: string[];
    }>;
    static analyzeCapacityForecast(organizationId: string, startDate: string, endDate: string): Promise<{
        forecast: any;
        gaps: string[];
    }>;
}
//# sourceMappingURL=ai.service.d.ts.map