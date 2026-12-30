"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const organization_controller_1 = require("./organization.controller");
const router = (0, express_1.Router)();
router.post('/', organization_controller_1.OrganizationController.create);
router.get('/:id', organization_controller_1.OrganizationController.getById);
router.patch('/:id', organization_controller_1.OrganizationController.update);
exports.default = router;
//# sourceMappingURL=organization.routes.js.map