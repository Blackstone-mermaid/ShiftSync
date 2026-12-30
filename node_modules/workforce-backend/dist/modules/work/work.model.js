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
exports.WorkItem = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const workItemSchema = new mongoose_1.Schema({
    organizationId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Organization',
        required: [true, 'Organization ID is required'],
    },
    projectId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Project',
        required: [true, 'Project ID is required'],
    },
    title: {
        type: String,
        required: [true, 'Work item title is required'],
        trim: true,
    },
    description: {
        type: String,
        trim: true,
    },
    priority: {
        type: String,
        enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
        default: 'MEDIUM',
    },
    status: {
        type: String,
        enum: ['PENDING', 'ASSIGNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'],
        default: 'PENDING',
    },
    requiredSkills: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: 'Skill',
        },
    ],
    estimatedDuration: {
        type: Number,
        required: [true, 'Estimated duration is required'],
        min: 0,
    },
    deadline: {
        type: Date,
        required: [true, 'Deadline is required'],
    },
    dependencies: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: 'WorkItem',
        },
    ],
    requiredEmployees: {
        type: Number,
        default: 1,
        min: 1,
    },
    progress: {
        type: Number,
        default: 0,
        min: 0,
        max: 100,
    },
    industryMetadata: {
        type: mongoose_1.Schema.Types.Mixed,
    },
}, {
    timestamps: true,
});
// Indexes
workItemSchema.index({ organizationId: 1, status: 1 });
workItemSchema.index({ organizationId: 1, projectId: 1 });
workItemSchema.index({ organizationId: 1, deadline: 1 });
workItemSchema.index({ organizationId: 1, priority: 1 });
exports.WorkItem = mongoose_1.default.model('WorkItem', workItemSchema);
//# sourceMappingURL=work.model.js.map