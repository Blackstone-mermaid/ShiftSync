import mongoose, { Document } from 'mongoose';
export interface IAttendanceRecord extends Document {
    organizationId: mongoose.Types.ObjectId;
    employeeId: mongoose.Types.ObjectId;
    date: Date;
    clockIn?: Date;
    clockOut?: Date;
    totalHours?: number;
    status: 'PRESENT' | 'ABSENT' | 'HALF_DAY' | 'ON_LEAVE' | 'REMOTE';
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
}
export declare const AttendanceRecord: mongoose.Model<IAttendanceRecord, {}, {}, {}, mongoose.Document<unknown, {}, IAttendanceRecord, {}, {}> & IAttendanceRecord & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=attendance.model.d.ts.map