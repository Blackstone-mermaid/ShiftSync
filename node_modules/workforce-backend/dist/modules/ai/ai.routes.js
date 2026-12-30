"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ai_controller_1 = require("./ai.controller");
const router = (0, express_1.Router)();
router.post('/chat', ai_controller_1.AIController.chat);
router.get('/schedule/:scheduleId/insights', ai_controller_1.AIController.getScheduleInsights);
router.get('/capacity-forecast', ai_controller_1.AIController.getCapacityForecast);
exports.default = router;
//# sourceMappingURL=ai.routes.js.map