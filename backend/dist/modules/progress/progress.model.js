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
exports.ProgressSubmission = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const progressSubmissionSchema = new mongoose_1.Schema({
    organizationId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Organization',
        required: [true, 'Organization ID is required'],
    },
    workItemId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'WorkItem',
        required: [true, 'Work item ID is required'],
    },
    employeeId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Employee',
        required: [true, 'Employee ID is required'],
    },
    previousApprovedProgress: {
        type: Number,
        required: [true, 'Previous approved progress is required'],
        min: 0,
        max: 100,
    },
    submittedProgress: {
        type: Number,
        required: [true, 'Submitted progress is required'],
        min: 0,
        max: 100,
    },
    comments: {
        type: String,
        trim: true,
    },
    attachments: [
        {
            type: String,
        },
    ],
    status: {
        type: String,
        enum: ['PENDING', 'APPROVED', 'REJECTED', 'REQUESTED_CLARIFICATION'],
        default: 'PENDING',
    },
    reviewedBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
    },
    reviewedAt: {
        type: Date,
    },
    reviewComment: {
        type: String,
        trim: true,
    },
}, {
    timestamps: true,
});
// Indexes
progressSubmissionSchema.index({ organizationId: 1, workItemId: 1 });
progressSubmissionSchema.index({ organizationId: 1, employeeId: 1 });
progressSubmissionSchema.index({ organizationId: 1, status: 1 });
exports.ProgressSubmission = mongoose_1.default.model('ProgressSubmission', progressSubmissionSchema);
//# sourceMappingURL=progress.model.js.map