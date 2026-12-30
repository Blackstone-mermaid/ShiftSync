"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Organization = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const organizationSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: [true, 'Organization name is required'],
        trim: true,
    },
    code: {
        type: String,
        required: [true, 'Organization code is required'],
        unique: true,
        uppercase: true,
        trim: true,
    },
    industry: {
        type: String,
        required: [true, 'Industry is required'],
        enum: ['IT', 'Logistics', 'Healthcare', 'Manufacturing', 'Retail', 'Education', 'Other'],
    },
    size: {
        type: String,
        required: [true, 'Organization size is required'],
        enum: ['1-50', '51-200', '201-500', '501-1000', '1000+'],
    },
    address: {
        street: { type: String, required: true },
        city: { type: String, required: true },
        state: { type: String, required: true },
        country: { type: String, required: true },
        postalCode: { type: String, required: true },
    },
    contact: {
        email: {
            type: String,
            required: [true, 'Contact email is required'],
            lowercase: true,
            trim: true,
        },
        phone: { type: String, required: true },
    },
    settings: {
        timezone: {
            type: String,
            default: 'UTC',
        },
        workingHours: {
            start: { type: String, default: '09:00' },
            end: { type: String, default: '17:00' },
        },
        workingDays: {
            type: [Number],
            default: [1, 2, 3, 4, 5], // Monday to Friday
        },
    },
    status: {
        type: String,
        enum: ['ACTIVE', 'INACTIVE', 'SUSPENDED'],
        default: 'ACTIVE',
    },
    subscription: {
        plan: {
            type: String,
            enum: ['STARTER', 'PROFESSIONAL', 'ENTERPRISE'],
            default: 'STARTER',
        },
        maxEmployees: {
            type: Number,
            default: 50,
        },
        expiresAt: {
            type: Date,
            default: () => new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year from now
        },
    },
}, {
    timestamps: true,
});
// Indexes
organizationSchema.index({ code: 1 }, { unique: true });
organizationSchema.index({ status: 1 });
exports.Organization = mongoose_1.default.model('Organization', organizationSchema);
//# sourceMappingURL=organization.model.js.map