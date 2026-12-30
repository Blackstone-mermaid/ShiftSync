import { Request, Response, NextFunction } from 'express';
export declare class SkillController {
    static createSkill(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getSkills(req: Request, res: Response, next: NextFunction): Promise<void>;
    static getSkillById(req: Request, res: Response, next: NextFunction): Promise<void>;
    static updateSkill(req: Request, res: Response, next: NextFunction): Promise<void>;
    static deleteSkill(req: Request, res: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=skill.controller.d.ts.map