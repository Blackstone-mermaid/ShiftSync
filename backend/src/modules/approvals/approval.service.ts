import { LeaveRequest } from '../leaves/leave.model';
import { ProgressSubmission } from '../progress/progress.model';
import { WorkItem } from '../work/work.model';

export class ApprovalService {
  static async getPendingApprovals(organizationId: string): Promise<{
    leaveRequests: any[];
    progressSubmissions: any[];
    counts: { leave: number; progress: number; total: number };
  }> {
    const [leaveRequests, progressSubmissions] = await Promise.all([
      LeaveRequest.find({ organizationId, status: 'PENDING' })
        .populate('employeeId', 'firstName lastName employeeCode designation')
        .sort({ createdAt: 1 })
        .limit(50),
      ProgressSubmission.find({ organizationId, status: 'PENDING' })
        .populate('employeeId', 'firstName lastName employeeCode')
        .populate('workItemId', 'title projectId')
        .sort({ createdAt: 1 })
        .limit(50),
    ]);

    return {
      leaveRequests,
      progressSubmissions,
      counts: {
        leave: leaveRequests.length,
        progress: progressSubmissions.length,
        total: leaveRequests.length + progressSubmissions.length,
      },
    };
  }

  static async getUnassignedWorkItems(organizationId: string): Promise<any[]> {
    return WorkItem.find({ organizationId, status: 'PENDING' })
      .populate('projectId', 'name')
      .sort({ deadline: 1 });
  }
}
