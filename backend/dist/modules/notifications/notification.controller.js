"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationController = void 0;
const notification_service_1 = require("./notification.service");
class NotificationController {
    static async list(req, res, next) {
        try {
            const user = req.user;
            const notifications = await notification_service_1.NotificationService.getForUser(req.organizationId, {
                userId: user?.id,
                employeeId: user?.employeeId,
            });
            res.status(200).json({ success: true, data: notifications });
        }
        catch (error) {
            next(error);
        }
    }
    static async markRead(req, res, next) {
        try {
            const notification = await notification_service_1.NotificationService.markRead(req.organizationId, req.params.id);
            res.status(200).json({ success: true, data: notification });
        }
        catch (error) {
            next(error);
        }
    }
    static async markAllRead(req, res, next) {
        try {
            const user = req.user;
            await notification_service_1.NotificationService.markAllRead(req.organizationId, {
                userId: user?.id,
                employeeId: user?.employeeId,
            });
            res.status(200).json({ success: true });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.NotificationController = NotificationController;
//# sourceMappingURL=notification.controller.js.map