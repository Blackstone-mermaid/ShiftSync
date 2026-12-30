"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const work_controller_1 = require("./work.controller");
const router = (0, express_1.Router)();
router.post('/', work_controller_1.WorkController.createWorkItem);
router.get('/', work_controller_1.WorkController.getWorkItems);
router.get('/my-work', work_controller_1.WorkController.getMyWork);
router.get('/:id', work_controller_1.WorkController.getWorkItemById);
router.put('/:id', work_controller_1.WorkController.updateWorkItem);
router.delete('/:id', work_controller_1.WorkController.deleteWorkItem);
exports.default = router;
//# sourceMappingURL=work.routes.js.map