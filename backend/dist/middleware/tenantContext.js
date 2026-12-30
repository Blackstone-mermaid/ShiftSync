"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tenantContext = void 0;
const errorHandler_1 = require("./errorHandler");
const tenantContext = (req, res, next) => {
    try {
        if (!req.user?.organizationId) {
            throw new errorHandler_1.AppError('Organization context not found', 400);
        }
        // Add organizationId to request for use in controllers
        req.organizationId = req.user.organizationId;
        next();
    }
    catch (error) {
        next(error);
    }
};
exports.tenantContext = tenantContext;
//# sourceMappingURL=tenantContext.js.map