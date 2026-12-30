import { Request, Response, NextFunction } from 'express';
import { OrganizationService } from './organization.service';
import { AppError } from '../../middleware/errorHandler';

export class OrganizationController {
  static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const org = await OrganizationService.createOrganization(req.body);
      res.status(201).json({ success: true, data: org });
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const org = await OrganizationService.getOrganization(req.params.id);
      if (!org) throw new AppError('Organization not found', 404);
      res.status(200).json({ success: true, data: org });
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const org = await OrganizationService.updateOrganization(req.params.id, req.body);
      if (!org) throw new AppError('Organization not found', 404);
      res.status(200).json({ success: true, data: org });
    } catch (error) {
      next(error);
    }
  }
}
