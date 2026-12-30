import mongoose, { Schema, Document } from 'mongoose';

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

const notificationSchema = new Schema<INotification>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    employeeId: { type: Schema.Types.ObjectId, ref: 'Employee' },
    type: {
      type: String,
      enum: ['LEAVE', 'PROGRESS', 'ASSIGNMENT', 'SCHEDULE', 'SYSTEM', 'APPROVAL'],
      required: true,
    },
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true },
    link: { type: String },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

notificationSchema.index({ organizationId: 1, userId: 1, read: 1 });
notificationSchema.index({ organizationId: 1, employeeId: 1 });
notificationSchema.index({ organizationId: 1, createdAt: -1 });

export const Notification = mongoose.model<INotification>('Notification', notificationSchema);
