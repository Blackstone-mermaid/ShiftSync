import mongoose, { Document } from 'mongoose';
export interface IProject extends Document {
    organizationId: mongoose.Types.ObjectId;
    name: string;
    code: string;
    description?: string;
    departmentId: mongoose.Types.ObjectId;
    managerId: mongoose.Types.ObjectId;
    priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    status: 'PLANNING' | 'ACTIVE' | 'ON_HOLD' | 'COMPLETED' | 'CANCELLED';
    startDate: Date;
    endDate: Date;
    budget?: number;
    progress: number;
    industryType?: string;
    metadata?: Record<string, any>;
    createdAt: Date;
    updatedAt: Date;
}
export declare const Project: mongoose.Model<IProject, {}, {}, {}, mongoose.Document<unknown, {}, IProject, {}, {}> & IProject & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=project.model.d.ts.map