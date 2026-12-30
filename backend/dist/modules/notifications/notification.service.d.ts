import { INotification } from './notification.model';
export declare class NotificationService {
    static notify(data: {
        organizationId: string;
        userId?: string;
        employeeId?: string;
        type: INotification['type'];
        title: string;
        message: string;
        link?: string;
    }): Promise<INotification>;
    static getForUser(organizationId: string, filters: {
        userId?: string;
        employeeId?: string;
    }): Promise<INotification[]>;
    static markRead(organizationId: string, notificationId: string): Promise<INotification | null>;
    static markAllRead(organizationId: string, filters: {
        userId?: string;
        employeeId?: string;
    }): Promise<void>;
}
//# sourceMappingURL=notification.service.d.ts.map