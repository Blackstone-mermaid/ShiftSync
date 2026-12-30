import { ISkill } from './skill.model';
export declare class SkillService {
    static createSkill(organizationId: string, skillData: any): Promise<ISkill>;
    static getSkills(organizationId: string, filters?: any): Promise<{
        skills: ISkill[];
        total: number;
    }>;
    static getSkillById(organizationId: string, skillId: string): Promise<ISkill>;
    static updateSkill(organizationId: string, skillId: string, updateData: any): Promise<ISkill>;
    static deleteSkill(organizationId: string, skillId: string): Promise<void>;
}
//# sourceMappingURL=skill.service.d.ts.map