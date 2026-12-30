import mongoose, { Schema, Document } from 'mongoose';

export interface IProgressSubmission extends Document {
  organizationId: mongoose.Types.ObjectId;
  workItemId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  previousApprovedProgress: number;
  submittedProgress: number;
  comments?: string;
  attachments: string[];
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'REQUESTED_CLARIFICATION';
  reviewedBy?: mongoose.Types.ObjectId;
  reviewedAt?: Date;
  reviewComment?: string;
  createdAt: Date;
  updatedAt: Date;
}

const progressSubmissionSchema = new Schema<IProgressSubmission>(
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
    previousApprovedProgress: {
      type: Number,
      required: [true, 'Previous approved progress is required'],
      min: 0,
      max: 100,
    },
    submittedProgress: {
      type: Number,
      required: [true, 'Submitted progress is required'],
      min: 0,
      max: 100,
    },
    comments: {
      type: String,
      trim: true,
    },
    attachments: [
      {
        type: String,
      },
    ],
    status: {
      type: String,
      enum: ['PENDING', 'APPROVED', 'REJECTED', 'REQUESTED_CLARIFICATION'],
      default: 'PENDING',
    },
    reviewedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    reviewedAt: {
      type: Date,
    },
    reviewComment: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
progressSubmissionSchema.index({ organizationId: 1, workItemId: 1 });
progressSubmissionSchema.index({ organizationId: 1, employeeId: 1 });
progressSubmissionSchema.index({ organizationId: 1, status: 1 });

export const ProgressSubmission = mongoose.model<IProgressSubmission>('ProgressSubmission', progressSubmissionSchema);
