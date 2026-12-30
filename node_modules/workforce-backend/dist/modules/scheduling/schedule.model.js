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
exports.Schedule = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const scheduleSchema = new mongoose_1.Schema({
    organizationId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Organization',
        required: [true, 'Organization ID is required'],
    },
    version: {
        type: Number,
        required: [true, 'Version is required'],
    },
    name: {
        type: String,
        required: [true, 'Schedule name is required'],
        trim: true,
    },
    startDate: {
        type: Date,
        required: [true, 'Start date is required'],
    },
    endDate: {
        type: Date,
        required: [true, 'End date is required'],
    },
    status: {
        type: String,
        enum: ['DRAFT', 'PUBLISHED', 'ARCHIVED'],
        default: 'DRAFT',
    },
    algorithm: {
        type: String,
        enum: ['RANDOM', 'GREEDY', 'ORTOOLS'],
        required: [true, 'Algorithm is required'],
    },
    constraints: {
        maxWorkingHours: { type: Number, default: 8 },
        minRestHours: { type: Number, default: 8 },
        maxConsecutiveDays: { type: Number, default: 5 },
    },
    metrics: {
        totalAssignments: { type: Number, default: 0 },
        assignedWorkItems: { type: Number, default: 0 },
        unassignedWorkItems: { type: Number, default: 0 },
        coverage: { type: Number, default: 0 },
        averageUtilization: { type: Number, default: 0 },
    },
    createdBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Created by is required'],
    },
    publishedBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
    },
    publishedAt: {
        type: Date,
    },
}, {
    timestamps: true,
});
// Indexes
scheduleSchema.index({ organizationId: 1, version: 1 }, { unique: true });
scheduleSchema.index({ organizationId: 1, status: 1 });
exports.Schedule = mongoose_1.default.model('Schedule', scheduleSchema);
//# sourceMappingURL=schedule.model.js.map