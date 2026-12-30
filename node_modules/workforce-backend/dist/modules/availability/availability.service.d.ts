import { IEmployeeAvailability } from './availability.model';
export declare class AvailabilityService {
    static setAvailability(organizationId: string, availabilityData: any, employeeId: string): Promise<IEmployeeAvailability>;
    static getAvailability(organizationId: string, filters?: any): Promise<{
        availability: IEmployeeAvailability[];
        total: number;
    }>;
    static updateAvailability(organizationId: string, availabilityId: string, updateData: any): Promise<IEmployeeAvailability>;
    static deleteAvailability(organizationId: string, availabilityId: string): Promise<void>;
}
//# sourceMappingURL=availability.service.d.ts.map