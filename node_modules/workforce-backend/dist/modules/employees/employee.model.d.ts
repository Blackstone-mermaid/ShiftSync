import mongoose, { Document } from 'mongoose';
export interface IEmployee extends Document {
    organizationId: mongoose.Types.ObjectId;
    userId: mongoose.Types.ObjectId;
    employeeCode: string;
    firstName: string;
    lastName: string;
    email: string;
    departmentId: mongoose.Types.ObjectId;
    managerId?: mongoose.Types.ObjectId;
    designation: string;
    employmentType: 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'INTERN';
    skills: mongoose.Types.ObjectId[];
    certifications: Array<{
        name: string;
        issuer: string;
        issuedDate: Date;
        expiryDate?: Date;
        verified: boolean;
    }>;
    status: 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE' | 'TERMINATED';
    joiningDate: Date;
    terminationDate?: Date;
    avatar?: string;
    phone?: string;
    location?: string;
    createdAt: Date;
    updatedAt: Date;
}
export declare const Employee: mongoose.Model<IEmployee, {}, {}, {}, mongoose.Document<unknown, {}, IEmployee, {}, {}> & IEmployee & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=employee.model.d.ts.map