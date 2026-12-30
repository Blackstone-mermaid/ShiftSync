import { Request, Response, NextFunction } from 'express';
export declare class ProjectController {
    static createProject(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getProjects(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getProjectById(req: Request, res: Response, next: NextFunction): Promise<void>;
    static updateProject(req: Request, res: Response, next: NextFunction): Promise<void>;
    static deleteProject(req: Request, res: Response, next: NextFunction): Promise<void>;
    static updateProgress(req: Request, res: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=project.controller.d.ts.map