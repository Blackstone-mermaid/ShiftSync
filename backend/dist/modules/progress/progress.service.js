"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProgressService = void 0;
const progress_model_1 = require("./progress.model");
const progressHistory_model_1 = require("./progressHistory.model");
const work_model_1 = require("../work/work.model");
const errorHandler_1 = require("../../middleware/errorHandler");
class ProgressService {
    static async submitProgress(organizationId, progressData, employeeId) {
        // Verify work item exists
        const workItem = await work_model_1.WorkItem.findOne({
            organizationId,
            _id: progressData.workItemId,
        });
        if (!workItem) {
            throw new errorHandler_1.AppError('Work item not found', 404);
        }
        // Get current approved progress
        const currentProgress = workItem.progress || 0;
        const progressSubmission = await progress_model_1.ProgressSubmission.create({
            organizationId,
            employeeId,
            previousApprovedProgress: currentProgress,
            ...progressData,
        });
        return progressSubmission;
    }
    static async getProgressSubmissions(organizationId, filters = {}) {
        const query = { organizationId };
        if (filters.workItemId) {
            query.workItemId = filters.workItemId;
        }
        if (filters.employeeId) {
            query.employeeId = filters.employeeId;
        }
        if (filters.status) {
            query.status = filters.status;
        }
        const page = parseInt(filters.page) || 1;
        const limit = parseInt(filters.limit) || 10;
        const skip = (page - 1) * limit;
        const submissions = await progress_model_1.ProgressSubmission.find(query)
            .populate('workItemId', 'title')
            .populate('employeeId', 'firstName lastName employeeCode')
            .populate('reviewedBy', 'firstName lastName')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
        const total = await progress_model_1.ProgressSubmission.countDocuments(query);
        return { submissions, total };
    }
    static async approveProgress(organizationId, submissionId, reviewerId, comment) {
        const submission = await progress_model_1.ProgressSubmission.findOne({
            organizationId,
            _id: submissionId,
        });
        if (!submission) {
            throw new errorHandler_1.AppError('Progress submission not found', 404);
        }
        if (submission.status !== 'PENDING') {
            throw new errorHandler_1.AppError('Progress submission has already been processed', 400);
        }
        submission.status = 'APPROVED';
        submission.reviewedBy = reviewerId;
        submission.reviewedAt = new Date();
        submission.reviewComment = comment;
        await submission.save();
        // Update work item progress
        const workItem = await work_model_1.WorkItem.findById(submission.workItemId);
        if (workItem) {
            workItem.progress = submission.submittedProgress;
            // Mark as completed if 100%
            if (submission.submittedProgress === 100) {
                workItem.status = 'COMPLETED';
            }
            await workItem.save();
        }
        // Record in history
        await progressHistory_model_1.ProgressHistory.create({
            organizationId,
            workItemId: submission.workItemId,
            employeeId: submission.employeeId,
            submissionId: submission._id,
            previousProgress: submission.previousApprovedProgress,
            newProgress: submission.submittedProgress,
            approvedBy: reviewerId,
            approvedAt: new Date(),
        });
        return submission;
    }
    static async rejectProgress(organizationId, submissionId, reviewerId, comment) {
        const submission = await progress_model_1.ProgressSubmission.findOne({
            organizationId,
            _id: submissionId,
        });
        if (!submission) {
            throw new errorHandler_1.AppError('Progress submission not found', 404);
        }
        if (submission.status !== 'PENDING') {
            throw new errorHandler_1.AppError('Progress submission has already been processed', 400);
        }
        submission.status = 'REJECTED';
        submission.reviewedBy = reviewerId;
        submission.reviewedAt = new Date();
        submission.reviewComment = comment;
        await submission.save();
        return submission;
    }
    static async requestClarification(organizationId, submissionId, reviewerId, comment) {
        const submission = await progress_model_1.ProgressSubmission.findOne({
            organizationId,
            _id: submissionId,
        });
        if (!submission) {
            throw new errorHandler_1.AppError('Progress submission not found', 404);
        }
        if (submission.status !== 'PENDING') {
            throw new errorHandler_1.AppError('Progress submission has already been processed', 400);
        }
        submission.status = 'REQUESTED_CLARIFICATION';
        submission.reviewedBy = reviewerId;
        submission.reviewedAt = new Date();
        submission.reviewComment = comment;
        await submission.save();
        return submission;
    }
}
exports.ProgressService = ProgressService;
//# sourceMappingURL=progress.service.js.map