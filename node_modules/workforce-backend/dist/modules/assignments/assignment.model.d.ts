import mongoose, { Document } from 'mongoose';
export interface IAssignment extends Document {
    organizationId: mongoose.Types.ObjectId;
    workItemId: mongoose.Types.ObjectId;
    employeeId: mongoose.Types.ObjectId;
    scheduleVersionId: mongoose.Types.ObjectId;
    scheduledStart: Date;
    scheduledEnd: Date;
    assignedBy: mongoose.Types.ObjectId;
    status: 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
    isLocked: boolean;
    actualStart?: Date;
    actualEnd?: Date;
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
}
export declare const Assignment: mongoose.Model<IAssignment, {}, {}, {}, mongoose.Document<unknown, {}, IAssignment, {}, {}> & IAssignment & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=assignment.model.d.ts.map