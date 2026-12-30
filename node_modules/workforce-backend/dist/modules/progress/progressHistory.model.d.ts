import mongoose, { Document } from 'mongoose';
export interface IProgressHistory extends Document {
    organizationId: mongoose.Types.ObjectId;
    workItemId: mongoose.Types.ObjectId;
    employeeId: mongoose.Types.ObjectId;
    submissionId: mongoose.Types.ObjectId;
    previousProgress: number;
    newProgress: number;
    approvedBy: mongoose.Types.ObjectId;
    approvedAt: Date;
    createdAt: Date;
}
export declare const ProgressHistory: mongoose.Model<IProgressHistory, {}, {}, {}, mongoose.Document<unknown, {}, IProgressHistory, {}, {}> & IProgressHistory & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=progressHistory.model.d.ts.map