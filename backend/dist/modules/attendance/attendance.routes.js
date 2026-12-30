"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const attendance_controller_1 = require("./attendance.controller");
const router = (0, express_1.Router)();
router.post('/clock-in', attendance_controller_1.AttendanceController.clockIn);
router.post('/clock-out', attendance_controller_1.AttendanceController.clockOut);
router.get('/', attendance_controller_1.AttendanceController.getRecords);
exports.default = router;
//# sourceMappingURL=attendance.routes.js.map