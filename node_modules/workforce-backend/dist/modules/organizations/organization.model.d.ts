import mongoose, { Document } from 'mongoose';
export interface IOrganization extends Document {
    name: string;
    code: string;
    industry: string;
    size: string;
    address: {
        street: string;
        city: string;
        state: string;
        country: string;
        postalCode: string;
    };
    contact: {
        email: string;
        phone: string;
    };
    settings: {
        timezone: string;
        workingHours: {
            start: string;
            end: string;
        };
        workingDays: number[];
    };
    status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
    subscription: {
        plan: string;
        maxEmployees: number;
        expiresAt: Date;
    };
    createdAt: Date;
    updatedAt: Date;
}
export declare const Organization: mongoose.Model<IOrganization, {}, {}, {}, mongoose.Document<unknown, {}, IOrganization, {}, {}> & IOrganization & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=organization.model.d.ts.map