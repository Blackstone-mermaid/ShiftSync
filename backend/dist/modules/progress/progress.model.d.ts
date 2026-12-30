import mongoose, { Document } from 'mongoose';
export interface IProgressSubmission extends Document {
    organizationId: mongoose.Types.ObjectId;
    workItemId: mongoose.Types.ObjectId;
    employeeId: mongoose.Types.ObjectId;
    previousApprovedProgress: number;
    submittedProgress: number;
    comments?: string;
    attachments: string[];
    status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'REQUESTED_CLARIFICATION';
    reviewedBy?: mongoose.Types.ObjectId;
    reviewedAt?: Date;
    reviewComment?: string;
    createdAt: Date;
    updatedAt: Date;
}
export declare const ProgressSubmission: mongoose.Model<IProgressSubmission, {}, {}, {}, mongoose.Document<unknown, {}, IProgressSubmission, {}, {}> & IProgressSubmission & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=progress.model.d.ts.map