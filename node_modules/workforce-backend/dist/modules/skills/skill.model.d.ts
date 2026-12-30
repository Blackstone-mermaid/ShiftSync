import mongoose, { Document } from 'mongoose';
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
export declare const Skill: mongoose.Model<ISkill, {}, {}, {}, mongoose.Document<unknown, {}, ISkill, {}, {}> & ISkill & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=skill.model.d.ts.map