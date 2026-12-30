"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = void 0;
const notification_model_1 = require("./notification.model");
class NotificationService {
    static async notify(data) {
        return notification_model_1.Notification.create(data);
    }
    static async getForUser(organizationId, filters) {
        const query = { organizationId, read: false };
        if (filters.userId)
            query.userId = filters.userId;
        if (filters.employeeId)
            query.employeeId = filters.employeeId;
        if (!filters.userId && !filters.employeeId)
            query.organizationId = organizationId;
        return notification_model_1.Notification.find(query).sort({ createdAt: -1 }).limit(50);
    }
    static async markRead(organizationId, notificationId) {
        return notification_model_1.Notification.findOneAndUpdate({ organizationId, _id: notificationId }, { read: true }, { new: true });
    }
    static async markAllRead(organizationId, filters) {
        const query = { organizationId, read: false };
        if (filters.userId)
            query.userId = filters.userId;
        if (filters.employeeId)
            query.employeeId = filters.employeeId;
        await notification_model_1.Notification.updateMany(query, { read: true });
    }
}
exports.NotificationService = NotificationService;
//# sourceMappingURL=notification.service.js.map