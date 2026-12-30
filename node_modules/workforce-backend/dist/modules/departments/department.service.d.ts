import { IDepartment } from './department.model';
export declare class DepartmentService {
    static createDepartment(organizationId: string, departmentData: any): Promise<IDepartment>;
    static getDepartments(organizationId: string, filters?: any): Promise<{
        departments: IDepartment[];
        total: number;
    }>;
    static getDepartmentById(organizationId: string, departmentId: string): Promise<IDepartment>;
    static updateDepartment(organizationId: string, departmentId: string, updateData: any): Promise<IDepartment>;
    static deleteDepartment(organizationId: string, departmentId: string): Promise<void>;
}
//# sourceMappingURL=department.service.d.ts.map