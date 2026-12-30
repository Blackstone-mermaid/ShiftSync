import mongoose, { Document } from 'mongoose';
export interface IWorkItem extends Document {
    organizationId: mongoose.Types.ObjectId;
    projectId: mongoose.Types.ObjectId;
    title: string;
    description?: string;
    priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    status: 'PENDING' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
    requiredSkills: mongoose.Types.ObjectId[];
    estimatedDuration: number;
    deadline: Date;
    dependencies: mongoose.Types.ObjectId[];
    requiredEmployees: number;
    progress: number;
    industryMetadata?: Record<string, any>;
    createdAt: Date;
    updatedAt: Date;
}
export declare const WorkItem: mongoose.Model<IWorkItem, {}, {}, {}, mongoose.Document<unknown, {}, IWorkItem, {}, {}> & IWorkItem & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=work.model.d.ts.map