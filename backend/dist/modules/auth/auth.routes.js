"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("./auth.controller");
const authenticate_1 = require("../../middleware/authenticate");
const router = (0, express_1.Router)();
router.post('/employee/login', auth_controller_1.AuthController.employeeLogin);
router.post('/admin/login', auth_controller_1.AuthController.adminLogin);
router.post('/refresh', auth_controller_1.AuthController.refreshToken);
router.post('/logout', authenticate_1.authenticate, auth_controller_1.AuthController.logout);
router.get('/me', authenticate_1.authenticate, auth_controller_1.AuthController.me);
exports.default = router;
//# sourceMappingURL=auth.routes.js.map