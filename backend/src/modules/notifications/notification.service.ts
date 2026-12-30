import { Notification, INotification } from './notification.model';

export class NotificationService {
  static async notify(data: {
    organizationId: string;
    userId?: string;
    employeeId?: string;
    type: INotification['type'];
    title: string;
    message: string;
    link?: string;
  }): Promise<INotification> {
    return Notification.create(data);
  }

  static async getForUser(organizationId: string, filters: { userId?: string; employeeId?: string }): Promise<INotification[]> {
    const query: any = { organizationId, read: false };
    if (filters.userId) query.userId = filters.userId;
    if (filters.employeeId) query.employeeId = filters.employeeId;
    if (!filters.userId && !filters.employeeId) query.organizationId = organizationId;

    return Notification.find(query).sort({ createdAt: -1 }).limit(50);
  }

  static async markRead(organizationId: string, notificationId: string): Promise<INotification | null> {
    return Notification.findOneAndUpdate(
      { organizationId, _id: notificationId },
      { read: true },
      { new: true }
    );
  }

  static async markAllRead(organizationId: string, filters: { userId?: string; employeeId?: string }): Promise<void> {
    const query: any = { organizationId, read: false };
    if (filters.userId) query.userId = filters.userId;
    if (filters.employeeId) query.employeeId = filters.employeeId;
    await Notification.updateMany(query, { read: true });
  }
}
