import mongoose, { Document } from 'mongoose';
export interface ISchedule extends Document {
    organizationId: mongoose.Types.ObjectId;
    version: number;
    name: string;
    startDate: Date;
    endDate: Date;
    status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
    algorithm: 'RANDOM' | 'GREEDY' | 'ORTOOLS';
    constraints: {
        maxWorkingHours: number;
        minRestHours: number;
        maxConsecutiveDays: number;
    };
    metrics: {
        totalAssignments: number;
        assignedWorkItems: number;
        unassignedWorkItems: number;
        coverage: number;
        averageUtilization: number;
    };
    createdBy: mongoose.Types.ObjectId;
    publishedBy?: mongoose.Types.ObjectId;
    publishedAt?: Date;
    createdAt: Date;
    updatedAt: Date;
}
export declare const Schedule: mongoose.Model<ISchedule, {}, {}, {}, mongoose.Document<unknown, {}, ISchedule, {}, {}> & ISchedule & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=schedule.model.d.ts.map