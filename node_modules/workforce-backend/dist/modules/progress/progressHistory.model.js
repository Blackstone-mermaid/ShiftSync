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
exports.ProgressHistory = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const progressHistorySchema = new mongoose_1.Schema({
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
    submissionId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'ProgressSubmission',
        required: [true, 'Submission ID is required'],
    },
    previousProgress: {
        type: Number,
        required: [true, 'Previous progress is required'],
    },
    newProgress: {
        type: Number,
        required: [true, 'New progress is required'],
    },
    approvedBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Approved by is required'],
    },
    approvedAt: {
        type: Date,
        required: [true, 'Approved at is required'],
    },
}, {
    timestamps: true,
});
// Indexes
progressHistorySchema.index({ organizationId: 1, workItemId: 1 });
progressHistorySchema.index({ organizationId: 1, employeeId: 1 });
exports.ProgressHistory = mongoose_1.default.model('ProgressHistory', progressHistorySchema);
//# sourceMappingURL=progressHistory.model.js.map