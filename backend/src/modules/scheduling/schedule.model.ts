import mongoose, { Schema, Document } from 'mongoose';

export interface ISchedule extends Document {
  organizationId: mongoose.Types.ObjectId;
  version: number;
  name: string;
  startDate: Date;
  endDate: Date;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  algorithm: 'RANDOM' | 'GREEDY' | 'ORTOOLS';
  constraints: {
    maxWorkingHours: number;
    minRestHours: number;
    maxConsecutiveDays: number;
  };
  metrics: {
    totalAssignments: number;
    assignedWorkItems: number;
    unassignedWorkItems: number;
    coverage: number;
    averageUtilization: number;
  };
  createdBy: mongoose.Types.ObjectId;
  publishedBy?: mongoose.Types.ObjectId;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const scheduleSchema = new Schema<ISchedule>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: 'Organization',
      required: [true, 'Organization ID is required'],
    },
    version: {
      type: Number,
      required: [true, 'Version is required'],
    },
    name: {
      type: String,
      required: [true, 'Schedule name is required'],
      trim: true,
    },
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
    },
    endDate: {
      type: Date,
      required: [true, 'End date is required'],
    },
    status: {
      type: String,
      enum: ['DRAFT', 'PUBLISHED', 'ARCHIVED'],
      default: 'DRAFT',
    },
    algorithm: {
      type: String,
      enum: ['RANDOM', 'GREEDY', 'ORTOOLS'],
      required: [true, 'Algorithm is required'],
    },
    constraints: {
      maxWorkingHours: { type: Number, default: 8 },
      minRestHours: { type: Number, default: 8 },
      maxConsecutiveDays: { type: Number, default: 5 },
    },
    metrics: {
      totalAssignments: { type: Number, default: 0 },
      assignedWorkItems: { type: Number, default: 0 },
      unassignedWorkItems: { type: Number, default: 0 },
      coverage: { type: Number, default: 0 },
      averageUtilization: { type: Number, default: 0 },
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Created by is required'],
    },
    publishedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    publishedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
scheduleSchema.index({ organizationId: 1, version: 1 }, { unique: true });
scheduleSchema.index({ organizationId: 1, status: 1 });

export const Schedule = mongoose.model<ISchedule>('Schedule', scheduleSchema);
