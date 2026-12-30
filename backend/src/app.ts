import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import { connectDatabase } from './config/database';
import { redis } from './config/redis';
import { errorHandler } from './middleware/errorHandler';
import { authenticate } from './middleware/authenticate';
import { tenantContext } from './middleware/tenantContext';

// Import routes
import authRoutes from './modules/auth/auth.routes';
import organizationRoutes from './modules/organizations/organization.routes';
import employeeRoutes from './modules/employees/employee.routes';
import departmentRoutes from './modules/departments/department.routes';
import skillRoutes from './modules/skills/skill.routes';
import projectRoutes from './modules/projects/project.routes';
import workRoutes from './modules/work/work.routes';
import availabilityRoutes from './modules/availability/availability.routes';
import leaveRoutes from './modules/leaves/leave.routes';
import attendanceRoutes from './modules/attendance/attendance.routes';
import approvalRoutes from './modules/approvals/approval.routes';
import schedulingRoutes from './modules/scheduling/scheduling.routes';
import progressRoutes from './modules/progress/progress.routes';
import analyticsRoutes from './modules/analytics/analytics.routes';
import aiRoutes from './modules/ai/ai.routes';
import notificationRoutes from './modules/notifications/notification.routes';

const app: Application = express();

// Security middleware
app.use(helmet());

// CORS configuration
const corsOptions = {
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};
app.use(cors(corsOptions));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'),
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check endpoint
app.get('/health', healthHandler);
app.get('/api/health', healthHandler);

function healthHandler(req: Request, res: Response) {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    redis: redis.status === 'ready' ? 'connected' : 'disconnected',
  });
}

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/organizations', organizationRoutes);
app.use('/api/employees', authenticate, tenantContext, employeeRoutes);
app.use('/api/departments', authenticate, tenantContext, departmentRoutes);
app.use('/api/skills', authenticate, tenantContext, skillRoutes);
app.use('/api/projects', authenticate, tenantContext, projectRoutes);
app.use('/api/work', authenticate, tenantContext, workRoutes);
app.use('/api/availability', authenticate, tenantContext, availabilityRoutes);
app.use('/api/leaves', authenticate, tenantContext, leaveRoutes);
app.use('/api/attendance', authenticate, tenantContext, attendanceRoutes);
app.use('/api/approvals', authenticate, tenantContext, approvalRoutes);
app.use('/api/schedules', authenticate, tenantContext, schedulingRoutes);
app.use('/api/progress', authenticate, tenantContext, progressRoutes);
app.use('/api/analytics', authenticate, tenantContext, analyticsRoutes);
app.use('/api/ai', authenticate, tenantContext, aiRoutes);
app.use('/api/notifications', authenticate, tenantContext, notificationRoutes);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
  });
});

// Error handling middleware
app.use(errorHandler);

export default app;
