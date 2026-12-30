"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const availability_controller_1 = require("./availability.controller");
const router = (0, express_1.Router)();
router.post('/', availability_controller_1.AvailabilityController.setAvailability);
router.get('/', availability_controller_1.AvailabilityController.getAvailability);
router.put('/:id', availability_controller_1.AvailabilityController.updateAvailability);
router.delete('/:id', availability_controller_1.AvailabilityController.deleteAvailability);
exports.default = router;
//# sourceMappingURL=availability.routes.js.map