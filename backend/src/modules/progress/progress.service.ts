import { ProgressSubmission, IProgressSubmission } from './progress.model';
import { ProgressHistory } from './progressHistory.model';
import { WorkItem } from '../work/work.model';
import { Employee } from '../employees/employee.model';
import { AppError } from '../../middleware/errorHandler';

export class ProgressService {
  static async submitProgress(
    organizationId: string,
    progressData: any,
    employeeId: string
  ): Promise<IProgressSubmission> {
    // Verify work item exists
    const workItem = await WorkItem.findOne({
      organizationId,
      _id: progressData.workItemId,
    });

    if (!workItem) {
      throw new AppError('Work item not found', 404);
    }

    // Get current approved progress
    const currentProgress = workItem.progress || 0;

    const progressSubmission = await ProgressSubmission.create({
      organizationId,
      employeeId,
      previousApprovedProgress: currentProgress,
      ...progressData,
    });

    return progressSubmission;
  }

  static async getProgressSubmissions(
    organizationId: string,
    filters: any = {}
  ): Promise<{ submissions: IProgressSubmission[]; total: number }> {
    const query: any = { organizationId };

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

    const submissions = await ProgressSubmission.find(query)
      .populate('workItemId', 'title')
      .populate('employeeId', 'firstName lastName employeeCode')
      .populate('reviewedBy', 'firstName lastName')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await ProgressSubmission.countDocuments(query);

    return { submissions, total };
  }

  static async approveProgress(
    organizationId: string,
    submissionId: string,
    reviewerId: string,
    comment?: string
  ): Promise<IProgressSubmission> {
    const submission = await ProgressSubmission.findOne({
      organizationId,
      _id: submissionId,
    });

    if (!submission) {
      throw new AppError('Progress submission not found', 404);
    }

    if (submission.status !== 'PENDING') {
      throw new AppError('Progress submission has already been processed', 400);
    }

    submission.status = 'APPROVED';
    submission.reviewedBy = reviewerId as any;
    submission.reviewedAt = new Date();
    submission.reviewComment = comment;

    await submission.save();

    // Update work item progress
    const workItem = await WorkItem.findById(submission.workItemId);
    if (workItem) {
      workItem.progress = submission.submittedProgress;
      
      // Mark as completed if 100%
      if (submission.submittedProgress === 100) {
        workItem.status = 'COMPLETED';
      }
      
      await workItem.save();
    }

    // Record in history
    await ProgressHistory.create({
      organizationId,
      workItemId: submission.workItemId,
      employeeId: submission.employeeId,
      submissionId: submission._id,
      previousProgress: submission.previousApprovedProgress,
      newProgress: submission.submittedProgress,
      approvedBy: reviewerId as any,
      approvedAt: new Date(),
    });

    return submission;
  }

  static async rejectProgress(
    organizationId: string,
    submissionId: string,
    reviewerId: string,
    comment?: string
  ): Promise<IProgressSubmission> {
    const submission = await ProgressSubmission.findOne({
      organizationId,
      _id: submissionId,
    });

    if (!submission) {
      throw new AppError('Progress submission not found', 404);
    }

    if (submission.status !== 'PENDING') {
      throw new AppError('Progress submission has already been processed', 400);
    }

    submission.status = 'REJECTED';
    submission.reviewedBy = reviewerId as any;
    submission.reviewedAt = new Date();
    submission.reviewComment = comment;

    await submission.save();

    return submission;
  }

  static async requestClarification(
    organizationId: string,
    submissionId: string,
    reviewerId: string,
    comment?: string
  ): Promise<IProgressSubmission> {
    const submission = await ProgressSubmission.findOne({
      organizationId,
      _id: submissionId,
    });

    if (!submission) {
      throw new AppError('Progress submission not found', 404);
    }

    if (submission.status !== 'PENDING') {
      throw new AppError('Progress submission has already been processed', 400);
    }

    submission.status = 'REQUESTED_CLARIFICATION';
    submission.reviewedBy = reviewerId as any;
    submission.reviewedAt = new Date();
    submission.reviewComment = comment;

    await submission.save();

    return submission;
  }
}
