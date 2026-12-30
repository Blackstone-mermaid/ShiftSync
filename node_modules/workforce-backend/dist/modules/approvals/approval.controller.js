"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApprovalController = void 0;
const approval_service_1 = require("./approval.service");
class ApprovalController {
    static async getPending(req, res, next) {
        try {
            const data = await approval_service_1.ApprovalService.getPendingApprovals(req.organizationId);
            res.status(200).json({ success: true, data });
        }
        catch (error) {
            next(error);
        }
    }
    static async getUnassigned(req, res, next) {
        try {
            const data = await approval_service_1.ApprovalService.getUnassignedWorkItems(req.organizationId);
            res.status(200).json({ success: true, data });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.ApprovalController = ApprovalController;
//# sourceMappingURL=approval.controller.js.map