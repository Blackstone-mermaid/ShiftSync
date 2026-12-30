import mongoose, { Schema, Document } from 'mongoose';

export interface IWorkItem extends Document {
  organizationId: mongoose.Types.ObjectId;
  projectId: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'PENDING' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  requiredSkills: mongoose.Types.ObjectId[];
  estimatedDuration: number; // in hours
  deadline: Date;
  dependencies: mongoose.Types.ObjectId[];
  requiredEmployees: number;
  progress: number;
  industryMetadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

const workItemSchema = new Schema<IWorkItem>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: 'Organization',
      required: [true, 'Organization ID is required'],
    },
    projectId: {
      type: Schema.Types.ObjectId,
      ref: 'Project',
      required: [true, 'Project ID is required'],
    },
    title: {
      type: String,
      required: [true, 'Work item title is required'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    priority: {
      type: String,
      enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
      default: 'MEDIUM',
    },
    status: {
      type: String,
      enum: ['PENDING', 'ASSIGNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'],
      default: 'PENDING',
    },
    requiredSkills: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Skill',
      },
    ],
    estimatedDuration: {
      type: Number,
      required: [true, 'Estimated duration is required'],
      min: 0,
    },
    deadline: {
      type: Date,
      required: [true, 'Deadline is required'],
    },
    dependencies: [
      {
        type: Schema.Types.ObjectId,
        ref: 'WorkItem',
      },
    ],
    requiredEmployees: {
      type: Number,
      default: 1,
      min: 1,
    },
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    industryMetadata: {
      type: Schema.Types.Mixed,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
workItemSchema.index({ organizationId: 1, status: 1 });
workItemSchema.index({ organizationId: 1, projectId: 1 });
workItemSchema.index({ organizationId: 1, deadline: 1 });
workItemSchema.index({ organizationId: 1, priority: 1 });

export const WorkItem = mongoose.model<IWorkItem>('WorkItem', workItemSchema);
