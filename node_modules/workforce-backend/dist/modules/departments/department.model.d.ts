import mongoose, { Document } from 'mongoose';
export interface IDepartment extends Document {
    organizationId: mongoose.Types.ObjectId;
    name: string;
    code: string;
    description?: string;
    headId?: mongoose.Types.ObjectId;
    budget?: number;
    location?: string;
    status: 'ACTIVE' | 'INACTIVE';
    createdAt: Date;
    updatedAt: Date;
}
export declare const Department: mongoose.Model<IDepartment, {}, {}, {}, mongoose.Document<unknown, {}, IDepartment, {}, {}> & IDepartment & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=department.model.d.ts.map