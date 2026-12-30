import { Request, Response, NextFunction } from 'express';
import { SkillService } from './skill.service';
import { AppError } from '../../middleware/errorHandler';

export class SkillController {
  static async createSkill(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const skillData = req.body;

      const skill = await SkillService.createSkill(organizationId, skillData);

      res.status(201).json({
        success: true,
        data: skill,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getSkills(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const filters = req.query;

      const result = await SkillService.getSkills(organizationId, filters);

      res.status(200).json({
        success: true,
        data: result.skills,
        total: result.total,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getSkillById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;

      const skill = await SkillService.getSkillById(organizationId, id);

      res.status(200).json({
        success: true,
        data: skill,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateSkill(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;
      const updateData = req.body;

      const skill = await SkillService.updateSkill(organizationId, id, updateData);

      res.status(200).json({
        success: true,
        data: skill,
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteSkill(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;

      await SkillService.deleteSkill(organizationId, id);

      res.status(200).json({
        success: true,
        message: 'Skill deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }
}
