import { Request, Response, NextFunction } from 'express';
import { ProjectService } from './project.service';
import { AppError } from '../../middleware/errorHandler';

export class ProjectController {
  static async createProject(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const projectData = req.body;

      const project = await ProjectService.createProject(organizationId, projectData);

      res.status(201).json({
        success: true,
        data: project,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getProjects(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const filters = req.query;

      const result = await ProjectService.getProjects(organizationId, filters);

      res.status(200).json({
        success: true,
        data: result.projects,
        pagination: {
          page: parseInt(filters.page as string) || 1,
          limit: parseInt(filters.limit as string) || 10,
          total: result.total,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  static async getProjectById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;

      const project = await ProjectService.getProjectById(organizationId, id);

      res.status(200).json({
        success: true,
        data: project,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateProject(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;
      const updateData = req.body;

      const project = await ProjectService.updateProject(organizationId, id, updateData);

      res.status(200).json({
        success: true,
        data: project,
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteProject(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;

      await ProjectService.deleteProject(organizationId, id);

      res.status(200).json({
        success: true,
        message: 'Project deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const organizationId = req.organizationId!;
      const { id } = req.params;
      const { progress } = req.body;

      const project = await ProjectService.updateProjectProgress(organizationId, id, progress);

      res.status(200).json({
        success: true,
        data: project,
      });
    } catch (error) {
      next(error);
    }
  }
}
