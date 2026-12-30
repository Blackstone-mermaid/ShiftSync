import mongoose, { Schema, Document } from 'mongoose';

export interface IAssignment extends Document {
  organizationId: mongoose.Types.ObjectId;
  workItemId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  scheduleVersionId: mongoose.Types.ObjectId;
  scheduledStart: Date;
  scheduledEnd: Date;
  assignedBy: mongoose.Types.ObjectId;
  status: 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  isLocked: boolean;
  actualStart?: Date;
  actualEnd?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const assignmentSchema = new Schema<IAssignment>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: 'Organization',
      required: [true, 'Organization ID is required'],
    },
    workItemId: {
      type: Schema.Types.ObjectId,
      ref: 'WorkItem',
      required: [true, 'Work item ID is required'],
    },
    employeeId: {
      type: Schema.Types.ObjectId,
      ref: 'Employee',
      required: [true, 'Employee ID is required'],
    },
    scheduleVersionId: {
      type: Schema.Types.ObjectId,
      ref: 'ScheduleVersion',
      required: [true, 'Schedule version ID is required'],
    },
    scheduledStart: {
      type: Date,
      required: [true, 'Scheduled start time is required'],
    },
    scheduledEnd: {
      type: Date,
      required: [true, 'Scheduled end time is required'],
    },
    assignedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Assigned by is required'],
    },
    status: {
      type: String,
      enum: ['ASSIGNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'],
      default: 'ASSIGNED',
    },
    isLocked: {
      type: Boolean,
      default: false,
    },
    actualStart: {
      type: Date,
    },
    actualEnd: {
      type: Date,
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
assignmentSchema.index({ organizationId: 1, employeeId: 1, scheduledStart: 1 });
assignmentSchema.index({ organizationId: 1, workItemId: 1 });
assignmentSchema.index({ organizationId: 1, status: 1 });

export const Assignment = mongoose.model<IAssignment>('Assignment', assignmentSchema);
