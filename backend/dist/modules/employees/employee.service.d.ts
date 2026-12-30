import { IEmployee } from './employee.model';
export declare class EmployeeService {
    static createEmployee(organizationId: string, employeeData: any, userId?: string): Promise<IEmployee>;
    static getEmployees(organizationId: string, filters?: any): Promise<{
        employees: IEmployee[];
        total: number;
    }>;
    static getEmployeeById(organizationId: string, employeeId: string): Promise<IEmployee>;
    static updateEmployee(organizationId: string, employeeId: string, updateData: any): Promise<IEmployee>;
    static deleteEmployee(organizationId: string, employeeId: string): Promise<void>;
    static importEmployeesFromCSV(organizationId: string, filePath: string): Promise<{
        success: number;
        failed: number;
        errors: string[];
    }>;
}
//# sourceMappingURL=employee.service.d.ts.map