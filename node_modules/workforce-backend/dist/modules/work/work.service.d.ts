import { IWorkItem } from './work.model';
export declare class WorkService {
    static createWorkItem(organizationId: string, workData: any): Promise<IWorkItem>;
    static getWorkItems(organizationId: string, filters?: any): Promise<{
        workItems: IWorkItem[];
        total: number;
    }>;
    static getWorkItemById(organizationId: string, workItemId: string): Promise<IWorkItem>;
    static updateWorkItem(organizationId: string, workItemId: string, updateData: any): Promise<IWorkItem>;
    static deleteWorkItem(organizationId: string, workItemId: string): Promise<void>;
    static getMyWork(organizationId: string, employeeId: string, filters?: any): Promise<{
        workItems: IWorkItem[];
        total: number;
    }>;
}
//# sourceMappingURL=work.service.d.ts.map