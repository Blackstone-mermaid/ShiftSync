"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const scheduling_controller_1 = require("./scheduling.controller");
const router = (0, express_1.Router)();
router.post('/generate', scheduling_controller_1.SchedulingController.generateSchedule);
router.get('/', scheduling_controller_1.SchedulingController.getSchedules);
router.patch('/:id/publish', scheduling_controller_1.SchedulingController.publishSchedule);
exports.default = router;
//# sourceMappingURL=scheduling.routes.js.map