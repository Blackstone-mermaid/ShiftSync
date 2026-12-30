import { IAttendanceRecord } from './attendance.model';
export declare class AttendanceService {
    static clockIn(organizationId: string, employeeId: string, notes?: string): Promise<IAttendanceRecord>;
    static clockOut(organizationId: string, employeeId: string, notes?: string): Promise<IAttendanceRecord>;
    static getRecords(organizationId: string, filters?: any): Promise<{
        records: IAttendanceRecord[];
        total: number;
    }>;
}
//# sourceMappingURL=attendance.service.d.ts.map