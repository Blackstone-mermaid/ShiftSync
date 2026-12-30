"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const auth_service_1 = require("./auth.service");
const errorHandler_1 = require("../../middleware/errorHandler");
class AuthController {
    static async employeeLogin(req, res, next) {
        try {
            const { employeeCode, email, password } = req.body;
            if (!employeeCode || !email || !password) {
                throw new errorHandler_1.AppError('Employee code, email, and password are required', 400);
            }
            const result = await auth_service_1.AuthService.employeeLogin(employeeCode, email, password);
            res.status(200).json({
                success: true,
                data: result,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async adminLogin(req, res, next) {
        try {
            const { adminId, email, password, role } = req.body;
            if (!adminId || !email || !password) {
                throw new errorHandler_1.AppError('Admin ID, email, and password are required', 400);
            }
            const result = await auth_service_1.AuthService.adminLogin(adminId, email, password, role);
            res.status(200).json({
                success: true,
                data: result,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async refreshToken(req, res, next) {
        try {
            const { refreshToken } = req.body;
            if (!refreshToken) {
                throw new errorHandler_1.AppError('Refresh token is required', 400);
            }
            const result = await auth_service_1.AuthService.refreshToken(refreshToken);
            res.status(200).json({
                success: true,
                data: result,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async logout(req, res, next) {
        try {
            const userId = req.user?.id;
            if (!userId) {
                throw new errorHandler_1.AppError('User not authenticated', 401);
            }
            await auth_service_1.AuthService.logout(userId);
            res.status(200).json({
                success: true,
                message: 'Logged out successfully',
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async me(req, res, next) {
        try {
            const user = req.user;
            res.status(200).json({
                success: true,
                data: user,
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=auth.controller.js.map