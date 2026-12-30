import mongoose, { Schema, Document } from 'mongoose';

export interface IProgressHistory extends Document {
  organizationId: mongoose.Types.ObjectId;
  workItemId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  submissionId: mongoose.Types.ObjectId;
  previousProgress: number;
  newProgress: number;
  approvedBy: mongoose.Types.ObjectId;
  approvedAt: Date;
  createdAt: Date;
}

const progressHistorySchema = new Schema<IProgressHistory>(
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
    submissionId: {
      type: Schema.Types.ObjectId,
      ref: 'ProgressSubmission',
      required: [true, 'Submission ID is required'],
    },
    previousProgress: {
      type: Number,
      required: [true, 'Previous progress is required'],
    },
    newProgress: {
      type: Number,
      required: [true, 'New progress is required'],
    },
    approvedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Approved by is required'],
    },
    approvedAt: {
      type: Date,
      required: [true, 'Approved at is required'],
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
progressHistorySchema.index({ organizationId: 1, workItemId: 1 });
progressHistorySchema.index({ organizationId: 1, employeeId: 1 });

export const ProgressHistory = mongoose.model<IProgressHistory>('ProgressHistory', progressHistorySchema);
