import mongoose, { Schema, Document } from 'mongoose';

export interface IOrganization extends Document {
  name: string;
  code: string;
  industry: string;
  size: string;
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  contact: {
    email: string;
    phone: string;
  };
  settings: {
    timezone: string;
    workingHours: {
      start: string;
      end: string;
    };
    workingDays: number[];
  };
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  subscription: {
    plan: string;
    maxEmployees: number;
    expiresAt: Date;
  };
  createdAt: Date;
  updatedAt: Date;
}

const organizationSchema = new Schema<IOrganization>(
  {
    name: {
      type: String,
      required: [true, 'Organization name is required'],
      trim: true,
    },
    code: {
      type: String,
      required: [true, 'Organization code is required'],
      uppercase: true,
      trim: true,
    },
    industry: {
      type: String,
      required: [true, 'Industry is required'],
      enum: ['IT', 'Logistics', 'Healthcare', 'Manufacturing', 'Retail', 'Education', 'Other'],
    },
    size: {
      type: String,
      required: [true, 'Organization size is required'],
      enum: ['1-50', '51-200', '201-500', '501-1000', '1000+'],
    },
    address: {
      street: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      country: { type: String, required: true },
      postalCode: { type: String, required: true },
    },
    contact: {
      email: {
        type: String,
        required: [true, 'Contact email is required'],
        lowercase: true,
        trim: true,
      },
      phone: { type: String, required: true },
    },
    settings: {
      timezone: {
        type: String,
        default: 'UTC',
      },
      workingHours: {
        start: { type: String, default: '09:00' },
        end: { type: String, default: '17:00' },
      },
      workingDays: {
        type: [Number],
        default: [1, 2, 3, 4, 5], // Monday to Friday
      },
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'INACTIVE', 'SUSPENDED'],
      default: 'ACTIVE',
    },
    subscription: {
      plan: {
        type: String,
        enum: ['STARTER', 'PROFESSIONAL', 'ENTERPRISE'],
        default: 'STARTER',
      },
      maxEmployees: {
        type: Number,
        default: 50,
      },
      expiresAt: {
        type: Date,
        default: () => new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year from now
      },
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
organizationSchema.index({ code: 1 }, { unique: true });
organizationSchema.index({ status: 1 });

export const Organization = mongoose.model<IOrganization>('Organization', organizationSchema);
