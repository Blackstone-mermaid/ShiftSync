"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApprovalService = void 0;
const leave_model_1 = require("../leaves/leave.model");
const progress_model_1 = require("../progress/progress.model");
const work_model_1 = require("../work/work.model");
class ApprovalService {
    static async getPendingApprovals(organizationId) {
        const [leaveRequests, progressSubmissions] = await Promise.all([
            leave_model_1.LeaveRequest.find({ organizationId, status: 'PENDING' })
                .populate('employeeId', 'firstName lastName employeeCode designation')
                .sort({ createdAt: 1 })
                .limit(50),
            progress_model_1.ProgressSubmission.find({ organizationId, status: 'PENDING' })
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
    static async getUnassignedWorkItems(organizationId) {
        return work_model_1.WorkItem.find({ organizationId, status: 'PENDING' })
            .populate('projectId', 'name')
            .sort({ deadline: 1 });
    }
}
exports.ApprovalService = ApprovalService;
//# sourceMappingURL=approval.service.js.map