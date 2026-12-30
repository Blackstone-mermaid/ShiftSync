import mongoose, { Schema, Document } from 'mongoose';

export interface ISkill extends Document {
  organizationId: mongoose.Types.ObjectId;
  name: string;
  category: string;
  description?: string;
  proficiencyLevels: string[];
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: Date;
  updatedAt: Date;
}

const skillSchema = new Schema<ISkill>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: 'Organization',
      required: [true, 'Organization ID is required'],
    },
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Skill category is required'],
      enum: ['TECHNICAL', 'SOFT_SKILL', 'CERTIFICATION', 'LANGUAGE', 'OTHER'],
    },
    description: {
      type: String,
      trim: true,
    },
    proficiencyLevels: {
      type: [String],
      default: ['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT'],
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'INACTIVE'],
      default: 'ACTIVE',
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
skillSchema.index({ organizationId: 1, name: 1 }, { unique: true });
skillSchema.index({ organizationId: 1, category: 1 });

export const Skill = mongoose.model<ISkill>('Skill', skillSchema);
