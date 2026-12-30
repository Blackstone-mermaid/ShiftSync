import mongoose, { Schema, Document } from 'mongoose';

export interface IEmployee extends Document {
  organizationId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  departmentId: mongoose.Types.ObjectId;
  managerId?: mongoose.Types.ObjectId;
  designation: string;
  employmentType: 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'INTERN';
  skills: mongoose.Types.ObjectId[];
  certifications: Array<{
    name: string;
    issuer: string;
    issuedDate: Date;
    expiryDate?: Date;
    verified: boolean;
  }>;
  status: 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE' | 'TERMINATED';
  joiningDate: Date;
  terminationDate?: Date;
  avatar?: string;
  phone?: string;
  location?: string;
  createdAt: Date;
  updatedAt: Date;
}

const employeeSchema = new Schema<IEmployee>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: 'Organization',
      required: [true, 'Organization ID is required'],
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    employeeCode: {
      type: String,
      required: [true, 'Employee code is required'],
      trim: true,
    },
    firstName: {
      type: String,
      required: [true, 'First name is required'],
      trim: true,
    },
    lastName: {
      type: String,
      required: [true, 'Last name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
    },
    departmentId: {
      type: Schema.Types.ObjectId,
      ref: 'Department',
      required: [true, 'Department ID is required'],
    },
    managerId: {
      type: Schema.Types.ObjectId,
      ref: 'Employee',
    },
    designation: {
      type: String,
      required: [true, 'Designation is required'],
      trim: true,
    },
    employmentType: {
      type: String,
      enum: ['FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERN'],
      default: 'FULL_TIME',
    },
    skills: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Skill',
      },
    ],
    certifications: [
      {
        name: { type: String, required: true },
        issuer: { type: String, required: true },
        issuedDate: { type: Date, required: true },
        expiryDate: { type: Date },
        verified: { type: Boolean, default: false },
      },
    ],
    status: {
      type: String,
      enum: ['ACTIVE', 'INACTIVE', 'ON_LEAVE', 'TERMINATED'],
      default: 'ACTIVE',
    },
    joiningDate: {
      type: Date,
      required: [true, 'Joining date is required'],
    },
    terminationDate: {
      type: Date,
    },
    avatar: {
      type: String,
    },
    phone: {
      type: String,
    },
    location: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
employeeSchema.index({ organizationId: 1, employeeCode: 1 }, { unique: true });
employeeSchema.index({ organizationId: 1, email: 1 });
employeeSchema.index({ organizationId: 1, departmentId: 1 });
employeeSchema.index({ organizationId: 1, status: 1 });

export const Employee = mongoose.model<IEmployee>('Employee', employeeSchema);
