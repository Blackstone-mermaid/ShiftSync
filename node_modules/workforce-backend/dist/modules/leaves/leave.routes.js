"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const leave_controller_1 = require("./leave.controller");
const router = (0, express_1.Router)();
router.post('/', leave_controller_1.LeaveController.createLeaveRequest);
router.get('/', leave_controller_1.LeaveController.getLeaveRequests);
router.patch('/:id/approve', leave_controller_1.LeaveController.approveLeaveRequest);
router.patch('/:id/reject', leave_controller_1.LeaveController.rejectLeaveRequest);
router.patch('/:id/cancel', leave_controller_1.LeaveController.cancelLeaveRequest);
exports.default = router;
//# sourceMappingURL=leave.routes.js.map