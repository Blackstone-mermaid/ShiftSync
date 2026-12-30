"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const approval_controller_1 = require("./approval.controller");
const router = (0, express_1.Router)();
router.get('/pending', approval_controller_1.ApprovalController.getPending);
router.get('/unassigned', approval_controller_1.ApprovalController.getUnassigned);
exports.default = router;
//# sourceMappingURL=approval.routes.js.map