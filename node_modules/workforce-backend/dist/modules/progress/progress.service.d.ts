import { IProgressSubmission } from './progress.model';
export declare class ProgressService {
    static submitProgress(organizationId: string, progressData: any, employeeId: string): Promise<IProgressSubmission>;
    static getProgressSubmissions(organizationId: string, filters?: any): Promise<{
        submissions: IProgressSubmission[];
        total: number;
    }>;
    static approveProgress(organizationId: string, submissionId: string, reviewerId: string, comment?: string): Promise<IProgressSubmission>;
    static rejectProgress(organizationId: string, submissionId: string, reviewerId: string, comment?: string): Promise<IProgressSubmission>;
    static requestClarification(organizationId: string, submissionId: string, reviewerId: string, comment?: string): Promise<IProgressSubmission>;
}
//# sourceMappingURL=progress.service.d.ts.map