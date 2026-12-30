import mongoose, { Document } from 'mongoose';
export interface IEmployeeAvailability extends Document {
    organizationId: mongoose.Types.ObjectId;
    employeeId: mongoose.Types.ObjectId;
    date: Date;
    startTime: string;
    endTime: string;
    status: 'AVAILABLE' | 'UNAVAILABLE' | 'ON_LEAVE';
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
}
export declare const EmployeeAvailability: mongoose.Model<IEmployeeAvailability, {}, {}, {}, mongoose.Document<unknown, {}, IEmployeeAvailability, {}, {}> & IEmployeeAvailability & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=availability.model.d.ts.map