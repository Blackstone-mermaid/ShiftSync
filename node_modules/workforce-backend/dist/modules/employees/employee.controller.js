"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.upload = exports.EmployeeController = void 0;
const employee_service_1 = require("./employee.service");
const errorHandler_1 = require("../../middleware/errorHandler");
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path_1.default.extname(file.originalname));
    },
});
const upload = (0, multer_1.default)({
    storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'text/csv' || file.originalname.endsWith('.csv')) {
            cb(null, true);
        }
        else {
            cb(new errorHandler_1.AppError('Only CSV files are allowed', 400));
        }
    },
});
exports.upload = upload;
class EmployeeController {
    static async createEmployee(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const employeeData = req.body;
            const employee = await employee_service_1.EmployeeService.createEmployee(organizationId, employeeData);
            res.status(201).json({
                success: true,
                data: employee,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getEmployees(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const filters = req.query;
            const result = await employee_service_1.EmployeeService.getEmployees(organizationId, filters);
            res.status(200).json({
                success: true,
                data: result.employees,
                pagination: {
                    page: parseInt(filters.page) || 1,
                    limit: parseInt(filters.limit) || 10,
                    total: result.total,
                },
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getEmployeeById(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            const employee = await employee_service_1.EmployeeService.getEmployeeById(organizationId, id);
            res.status(200).json({
                success: true,
                data: employee,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async updateEmployee(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            const updateData = req.body;
            const employee = await employee_service_1.EmployeeService.updateEmployee(organizationId, id, updateData);
            res.status(200).json({
                success: true,
                data: employee,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async deleteEmployee(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            await employee_service_1.EmployeeService.deleteEmployee(organizationId, id);
            res.status(200).json({
                success: true,
                message: 'Employee deleted successfully',
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async importEmployees(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const file = req.file;
            if (!file) {
                throw new errorHandler_1.AppError('No file uploaded', 400);
            }
            const result = await employee_service_1.EmployeeService.importEmployeesFromCSV(organizationId, file.path);
            res.status(200).json({
                success: true,
                data: result,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static exportCSV(req, res, next) {
        upload.single('file')(req, res, next);
    }
}
exports.EmployeeController = EmployeeController;
//# sourceMappingURL=employee.controller.js.map