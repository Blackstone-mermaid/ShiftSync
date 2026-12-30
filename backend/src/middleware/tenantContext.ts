import { Request, Response, NextFunction } from 'express';
import { AppError } from './errorHandler';
import { AuthRequest } from './authenticate';

export const tenantContext = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  try {
    if (!req.user?.organizationId) {
      throw new AppError('Organization context not found', 400);
    }

    // Add organizationId to request for use in controllers
    req.organizationId = req.user.organizationId;
    next();
  } catch (error) {
    next(error);
  }
};

declare module 'express' {
  interface Request {
    organizationId?: string;
  }
}
