import mongoose, { Document } from 'mongoose';
export interface INotification extends Document {
    organizationId: mongoose.Types.ObjectId;
    userId?: mongoose.Types.ObjectId;
    employeeId?: mongoose.Types.ObjectId;
    type: 'LEAVE' | 'PROGRESS' | 'ASSIGNMENT' | 'SCHEDULE' | 'SYSTEM' | 'APPROVAL';
    title: string;
    message: string;
    link?: string;
    read: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export declare const Notification: mongoose.Model<INotification, {}, {}, {}, mongoose.Document<unknown, {}, INotification, {}, {}> & INotification & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=notification.model.d.ts.map