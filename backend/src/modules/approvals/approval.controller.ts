import { Request, Response, NextFunction } from 'express';
import { ApprovalService } from './approval.service';

export class ApprovalController {
  static async getPending(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await ApprovalService.getPendingApprovals(req.organizationId!);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async getUnassigned(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await ApprovalService.getUnassignedWorkItems(req.organizationId!);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }
}
