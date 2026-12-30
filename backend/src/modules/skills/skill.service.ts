import { Skill, ISkill } from './skill.model';
import { AppError } from '../../middleware/errorHandler';

export class SkillService {
  static async createSkill(
    organizationId: string,
    skillData: any
  ): Promise<ISkill> {
    const skill = await Skill.create({
      organizationId,
      ...skillData,
    });

    return skill;
  }

  static async getSkills(
    organizationId: string,
    filters: any = {}
  ): Promise<{ skills: ISkill[]; total: number }> {
    const query: any = { organizationId };

    if (filters.category) {
      query.category = filters.category;
    }

    if (filters.status) {
      query.status = filters.status;
    }

    if (filters.search) {
      query.$or = [
        { name: { $regex: filters.search, $options: 'i' } },
        { description: { $regex: filters.search, $options: 'i' } },
      ];
    }

    const skills = await Skill.find(query).sort({ name: 1 });

    const total = await Skill.countDocuments(query);

    return { skills, total };
  }

  static async getSkillById(
    organizationId: string,
    skillId: string
  ): Promise<ISkill> {
    const skill = await Skill.findOne({
      organizationId,
      _id: skillId,
    });

    if (!skill) {
      throw new AppError('Skill not found', 404);
    }

    return skill;
  }

  static async updateSkill(
    organizationId: string,
    skillId: string,
    updateData: any
  ): Promise<ISkill> {
    const skill = await Skill.findOneAndUpdate(
      { organizationId, _id: skillId },
      updateData,
      { new: true, runValidators: true }
    );

    if (!skill) {
      throw new AppError('Skill not found', 404);
    }

    return skill;
  }

  static async deleteSkill(
    organizationId: string,
    skillId: string
  ): Promise<void> {
    const skill = await Skill.findOneAndDelete({
      organizationId,
      _id: skillId,
    });

    if (!skill) {
      throw new AppError('Skill not found', 404);
    }
  }
}
