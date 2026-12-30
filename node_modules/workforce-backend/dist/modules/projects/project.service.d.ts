import { IProject } from './project.model';
export declare class ProjectService {
    static createProject(organizationId: string, projectData: any): Promise<IProject>;
    static getProjects(organizationId: string, filters?: any): Promise<{
        projects: IProject[];
        total: number;
    }>;
    static getProjectById(organizationId: string, projectId: string): Promise<IProject>;
    static updateProject(organizationId: string, projectId: string, updateData: any): Promise<IProject>;
    static deleteProject(organizationId: string, projectId: string): Promise<void>;
    static updateProjectProgress(organizationId: string, projectId: string, progress: number): Promise<IProject>;
}
//# sourceMappingURL=project.service.d.ts.map