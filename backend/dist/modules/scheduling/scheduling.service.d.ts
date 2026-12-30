import { ISchedule } from './schedule.model';
export interface SchedulingResult {
    assignments: any[];
    metrics: {
        totalAssignments: number;
        assignedWorkItems: number;
        unassignedWorkItems: number;
        coverage: number;
        averageUtilization: number;
    };
    unassigned: string[];
}
export declare class SchedulingService {
    static generateSchedule(organizationId: string, scheduleData: any, userId: string): Promise<ISchedule>;
    static randomAssignment(organizationId: string, workItems: any[], employees: any[], startDate: string, endDate: string, constraints: any): Promise<SchedulingResult>;
    static greedyAssignment(organizationId: string, workItems: any[], employees: any[], startDate: string, endDate: string, constraints: any): Promise<SchedulingResult>;
    static orToolsAssignment(organizationId: string, workItems: any[], employees: any[], startDate: string, endDate: string, constraints: any): Promise<SchedulingResult>;
    static publishSchedule(organizationId: string, scheduleId: string, userId: string): Promise<ISchedule>;
    static getSchedules(organizationId: string): Promise<ISchedule[]>;
}
//# sourceMappingURL=scheduling.service.d.ts.map