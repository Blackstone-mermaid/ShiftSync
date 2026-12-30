"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const progress_controller_1 = require("./progress.controller");
const router = (0, express_1.Router)();
router.post('/', progress_controller_1.ProgressController.submitProgress);
router.get('/', progress_controller_1.ProgressController.getProgressSubmissions);
router.patch('/:id/approve', progress_controller_1.ProgressController.approveProgress);
router.patch('/:id/reject', progress_controller_1.ProgressController.rejectProgress);
router.patch('/:id/clarification', progress_controller_1.ProgressController.requestClarification);
exports.default = router;
//# sourceMappingURL=progress.routes.js.map