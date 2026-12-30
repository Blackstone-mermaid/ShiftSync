"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const mongoose_1 = __importDefault(require("mongoose"));
const redis_1 = require("./config/redis");
const errorHandler_1 = require("./middleware/errorHandler");
const authenticate_1 = require("./middleware/authenticate");
const tenantContext_1 = require("./middleware/tenantContext");
// Import routes
const auth_routes_1 = __importDefault(require("./modules/auth/auth.routes"));
const organization_routes_1 = __importDefault(require("./modules/organizations/organization.routes"));
const employee_routes_1 = __importDefault(require("./modules/employees/employee.routes"));
const department_routes_1 = __importDefault(require("./modules/departments/department.routes"));
const skill_routes_1 = __importDefault(require("./modules/skills/skill.routes"));
const project_routes_1 = __importDefault(require("./modules/projects/project.routes"));
const work_routes_1 = __importDefault(require("./modules/work/work.routes"));
const availability_routes_1 = __importDefault(require("./modules/availability/availability.routes"));
const leave_routes_1 = __importDefault(require("./modules/leaves/leave.routes"));
const attendance_routes_1 = __importDefault(require("./modules/attendance/attendance.routes"));
const approval_routes_1 = __importDefault(require("./modules/approvals/approval.routes"));
const scheduling_routes_1 = __importDefault(require("./modules/scheduling/scheduling.routes"));
const progress_routes_1 = __importDefault(require("./modules/progress/progress.routes"));
const analytics_routes_1 = __importDefault(require("./modules/analytics/analytics.routes"));
const ai_routes_1 = __importDefault(require("./modules/ai/ai.routes"));
const notification_routes_1 = __importDefault(require("./modules/notifications/notification.routes"));
const app = (0, express_1.default)();
// Security middleware
app.use((0, helmet_1.default)());
// CORS configuration
const corsOptions = {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
};
app.use((0, cors_1.default)(corsOptions));
// Rate limiting
const limiter = (0, express_rate_limit_1.default)({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'),
    message: 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
});
app.use('/api/', limiter);
// Body parsing middleware
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ extended: true, limit: '10mb' }));
// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        database: mongoose_1.default.connection.readyState === 1 ? 'connected' : 'disconnected',
        redis: redis_1.redis.status === 'ready' ? 'connected' : 'disconnected',
    });
});
// API routes
app.use('/api/auth', auth_routes_1.default);
app.use('/api/organizations', organization_routes_1.default);
app.use('/api/employees', authenticate_1.authenticate, tenantContext_1.tenantContext, employee_routes_1.default);
app.use('/api/departments', authenticate_1.authenticate, tenantContext_1.tenantContext, department_routes_1.default);
app.use('/api/skills', authenticate_1.authenticate, tenantContext_1.tenantContext, skill_routes_1.default);
app.use('/api/projects', authenticate_1.authenticate, tenantContext_1.tenantContext, project_routes_1.default);
app.use('/api/work', authenticate_1.authenticate, tenantContext_1.tenantContext, work_routes_1.default);
app.use('/api/availability', authenticate_1.authenticate, tenantContext_1.tenantContext, availability_routes_1.default);
app.use('/api/leaves', authenticate_1.authenticate, tenantContext_1.tenantContext, leave_routes_1.default);
app.use('/api/attendance', authenticate_1.authenticate, tenantContext_1.tenantContext, attendance_routes_1.default);
app.use('/api/approvals', authenticate_1.authenticate, tenantContext_1.tenantContext, approval_routes_1.default);
app.use('/api/schedules', authenticate_1.authenticate, tenantContext_1.tenantContext, scheduling_routes_1.default);
app.use('/api/progress', authenticate_1.authenticate, tenantContext_1.tenantContext, progress_routes_1.default);
app.use('/api/analytics', authenticate_1.authenticate, tenantContext_1.tenantContext, analytics_routes_1.default);
app.use('/api/ai', authenticate_1.authenticate, tenantContext_1.tenantContext, ai_routes_1.default);
app.use('/api/notifications', authenticate_1.authenticate, tenantContext_1.tenantContext, notification_routes_1.default);
// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Route not found',
    });
});
// Error handling middleware
app.use(errorHandler_1.errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map