"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrganizationController = void 0;
const organization_service_1 = require("./organization.service");
const errorHandler_1 = require("../../middleware/errorHandler");
class OrganizationController {
    static async create(req, res, next) {
        try {
            const org = await organization_service_1.OrganizationService.createOrganization(req.body);
            res.status(201).json({ success: true, data: org });
        }
        catch (error) {
            next(error);
        }
    }
    static async getById(req, res, next) {
        try {
            const org = await organization_service_1.OrganizationService.getOrganization(req.params.id);
            if (!org)
                throw new errorHandler_1.AppError('Organization not found', 404);
            res.status(200).json({ success: true, data: org });
        }
        catch (error) {
            next(error);
        }
    }
    static async update(req, res, next) {
        try {
            const org = await organization_service_1.OrganizationService.updateOrganization(req.params.id, req.body);
            if (!org)
                throw new errorHandler_1.AppError('Organization not found', 404);
            res.status(200).json({ success: true, data: org });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.OrganizationController = OrganizationController;
//# sourceMappingURL=organization.controller.js.map