"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const user_model_1 = require("./user.model");
const employee_model_1 = require("../employees/employee.model");
const errorHandler_1 = require("../../middleware/errorHandler");
const JWT_SECRET = process.env.JWT_SECRET || 'default-secret';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'default-refresh-secret';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '15m';
const JWT_REFRESH_EXPIRES_IN = process.env.JWT_REFRESH_EXPIRES_IN || '7d';
class AuthService {
    static async hashPassword(password) {
        return bcryptjs_1.default.hash(password, 12);
    }
    static async comparePassword(password, hashedPassword) {
        return bcryptjs_1.default.compare(password, hashedPassword);
    }
    static generateTokens(payload) {
        const accessToken = jsonwebtoken_1.default.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
        const refreshToken = jsonwebtoken_1.default.sign(payload, JWT_REFRESH_SECRET, { expiresIn: JWT_REFRESH_EXPIRES_IN });
        return { accessToken, refreshToken };
    }
    static verifyToken(token, isRefresh = false) {
        const secret = isRefresh ? JWT_REFRESH_SECRET : JWT_SECRET;
        return jsonwebtoken_1.default.verify(token, secret);
    }
    static async employeeLogin(employeeCode, email, password) {
        // Find employee by code and email
        const employee = await employee_model_1.Employee.findOne({ employeeCode, email }).populate('userId');
        if (!employee) {
            throw new errorHandler_1.AppError('Invalid credentials', 401);
        }
        const user = await user_model_1.User.findById(employee.userId);
        if (!user) {
            throw new errorHandler_1.AppError('User account not found', 401);
        }
        if (user.status !== 'ACTIVE') {
            throw new errorHandler_1.AppError('Account is not active', 401);
        }
        const isPasswordValid = await this.comparePassword(password, user.password);
        if (!isPasswordValid) {
            throw new errorHandler_1.AppError('Invalid credentials', 401);
        }
        const payload = {
            id: user._id.toString(),
            email: user.email,
            role: user.role,
            organizationId: user.organizationId.toString(),
            employeeId: employee._id.toString(),
        };
        const tokens = this.generateTokens(payload);
        // Update last login
        user.lastLogin = new Date();
        await user.save();
        return {
            ...tokens,
            user: payload,
        };
    }
    static async adminLogin(adminId, email, password, role) {
        // Find user by email
        const user = await user_model_1.User.findOne({ email });
        if (!user) {
            throw new errorHandler_1.AppError('Invalid credentials', 401);
        }
        if (user.status !== 'ACTIVE') {
            throw new errorHandler_1.AppError('Account is not active', 401);
        }
        const isPasswordValid = await this.comparePassword(password, user.password);
        if (!isPasswordValid) {
            throw new errorHandler_1.AppError('Invalid credentials', 401);
        }
        // Verify role matches
        if (role && user.role !== role) {
            throw new errorHandler_1.AppError('Role does not match account permissions', 403);
        }
        const payload = {
            id: user._id.toString(),
            email: user.email,
            role: user.role,
            organizationId: user.organizationId.toString(),
        };
        const tokens = this.generateTokens(payload);
        // Update last login
        user.lastLogin = new Date();
        await user.save();
        return {
            ...tokens,
            user: payload,
        };
    }
    static async refreshToken(refreshToken) {
        try {
            const decoded = this.verifyToken(refreshToken, true);
            const newAccessToken = jsonwebtoken_1.default.sign({
                id: decoded.id,
                email: decoded.email,
                role: decoded.role,
                organizationId: decoded.organizationId,
                employeeId: decoded.employeeId,
            }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
            return { accessToken: newAccessToken };
        }
        catch (error) {
            throw new errorHandler_1.AppError('Invalid refresh token', 401);
        }
    }
    static async logout(userId) {
        // In a real implementation, you would add the token to a blacklist in Redis
        // For now, we'll just return success
        return;
    }
}
exports.AuthService = AuthService;
//# sourceMappingURL=auth.service.js.map