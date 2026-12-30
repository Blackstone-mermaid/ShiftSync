"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrganizationService = void 0;
const organization_model_1 = require("./organization.model");
const errorHandler_1 = require("../../middleware/errorHandler");
class OrganizationService {
    static async createOrganization(data) {
        const existing = await organization_model_1.Organization.findOne({ code: data.code.toUpperCase() });
        if (existing)
            throw new errorHandler_1.AppError('Organization code already exists', 409);
        return organization_model_1.Organization.create({ ...data, code: data.code.toUpperCase() });
    }
    static async getOrganization(id) {
        return organization_model_1.Organization.findById(id);
    }
    static async updateOrganization(id, data) {
        return organization_model_1.Organization.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    }
    static async listOrganizations() {
        return organization_model_1.Organization.find().sort({ createdAt: -1 });
    }
}
exports.OrganizationService = OrganizationService;
//# sourceMappingURL=organization.service.js.map