import mongoose, { Schema, Document } from 'mongoose';

export interface IEmployeeAvailability extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  date: Date;
  startTime: string;
  endTime: string;
  status: 'AVAILABLE' | 'UNAVAILABLE' | 'ON_LEAVE';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const availabilitySchema = new Schema<IEmployeeAvailability>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: 'Organization',
      required: [true, 'Organization ID is required'],
    },
    employeeId: {
      type: Schema.Types.ObjectId,
      ref: 'Employee',
      required: [true, 'Employee ID is required'],
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
    },
    startTime: {
      type: String,
      required: [true, 'Start time is required'],
    },
    endTime: {
      type: String,
      required: [true, 'End time is required'],
    },
    status: {
      type: String,
      enum: ['AVAILABLE', 'UNAVAILABLE', 'ON_LEAVE'],
      default: 'AVAILABLE',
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
availabilitySchema.index({ organizationId: 1, employeeId: 1, date: 1 }, { unique: true });
availabilitySchema.index({ organizationId: 1, date: 1 });

export const EmployeeAvailability = mongoose.model<IEmployeeAvailability>('EmployeeAvailability', availabilitySchema);
