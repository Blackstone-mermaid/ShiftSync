"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeService = void 0;
const employee_model_1 = require("./employee.model");
const department_model_1 = require("../departments/department.model");
const skill_model_1 = require("../skills/skill.model");
const user_model_1 = require("../auth/user.model");
const auth_service_1 = require("../auth/auth.service");
const errorHandler_1 = require("../../middleware/errorHandler");
const csv_parser_1 = __importDefault(require("csv-parser"));
const fs_1 = __importDefault(require("fs"));
class EmployeeService {
    static async createEmployee(organizationId, employeeData, userId) {
        // Check if employee code already exists
        const existingEmployee = await employee_model_1.Employee.findOne({
            organizationId,
            employeeCode: employeeData.employeeCode,
        });
        if (existingEmployee) {
            throw new errorHandler_1.AppError('Employee code already exists', 409);
        }
        // Verify department exists
        const department = await department_model_1.Department.findOne({
            organizationId,
            _id: employeeData.departmentId,
        });
        if (!department) {
            throw new errorHandler_1.AppError('Department not found', 404);
        }
        // Verify skills exist
        if (employeeData.skills && employeeData.skills.length > 0) {
            const skills = await skill_model_1.Skill.find({
                organizationId,
                _id: { $in: employeeData.skills },
            });
            if (skills.length !== employeeData.skills.length) {
                throw new errorHandler_1.AppError('One or more skills not found', 404);
            }
        }
        // Create user if not provided
        let user;
        if (!userId) {
            const hashedPassword = await auth_service_1.AuthService.hashPassword(employeeData.password || 'Password123!');
            user = await user_model_1.User.create({
                organizationId,
                email: employeeData.email,
                password: hashedPassword,
                role: employeeData.role || 'EMPLOYEE',
                status: 'ACTIVE',
            });
            userId = user._id.toString();
        }
        const employee = await employee_model_1.Employee.create({
            organizationId,
            userId,
            ...employeeData,
        });
        return employee;
    }
    static async getEmployees(organizationId, filters = {}) {
        const query = { organizationId };
        if (filters.departmentId) {
            query.departmentId = filters.departmentId;
        }
        if (filters.status) {
            query.status = filters.status;
        }
        if (filters.search) {
            query.$or = [
                { firstName: { $regex: filters.search, $options: 'i' } },
                { lastName: { $regex: filters.search, $options: 'i' } },
                { email: { $regex: filters.search, $options: 'i' } },
                { employeeCode: { $regex: filters.search, $options: 'i' } },
            ];
        }
        const page = parseInt(filters.page) || 1;
        const limit = parseInt(filters.limit) || 10;
        const skip = (page - 1) * limit;
        const employees = await employee_model_1.Employee.find(query)
            .populate('departmentId', 'name code')
            .populate('managerId', 'firstName lastName employeeCode')
            .populate('skills', 'name category')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
        const total = await employee_model_1.Employee.countDocuments(query);
        return { employees, total };
    }
    static async getEmployeeById(organizationId, employeeId) {
        const employee = await employee_model_1.Employee.findOne({
            organizationId,
            _id: employeeId,
        })
            .populate('departmentId')
            .populate('managerId', 'firstName lastName employeeCode')
            .populate('skills')
            .populate('userId', 'email role status');
        if (!employee) {
            throw new errorHandler_1.AppError('Employee not found', 404);
        }
        return employee;
    }
    static async updateEmployee(organizationId, employeeId, updateData) {
        const employee = await employee_model_1.Employee.findOneAndUpdate({ organizationId, _id: employeeId }, updateData, { new: true, runValidators: true }).populate('departmentId');
        if (!employee) {
            throw new errorHandler_1.AppError('Employee not found', 404);
        }
        return employee;
    }
    static async deleteEmployee(organizationId, employeeId) {
        const employee = await employee_model_1.Employee.findOneAndDelete({
            organizationId,
            _id: employeeId,
        });
        if (!employee) {
            throw new errorHandler_1.AppError('Employee not found', 404);
        }
        // Soft delete by setting status to TERMINATED
        employee.status = 'TERMINATED';
        employee.terminationDate = new Date();
        await employee.save();
    }
    static async importEmployeesFromCSV(organizationId, filePath) {
        const results = [];
        const errors = [];
        let success = 0;
        let failed = 0;
        return new Promise((resolve, reject) => {
            fs_1.default.createReadStream(filePath)
                .pipe((0, csv_parser_1.default)())
                .on('data', (data) => results.push(data))
                .on('end', async () => {
                for (const row of results) {
                    try {
                        await this.createEmployee(organizationId, {
                            employeeCode: row.employeeCode,
                            firstName: row.firstName,
                            lastName: row.lastName,
                            email: row.email,
                            departmentId: row.departmentId,
                            designation: row.designation,
                            employmentType: row.employmentType || 'FULL_TIME',
                            password: row.password || 'Password123!',
                            role: row.role || 'EMPLOYEE',
                            joiningDate: new Date(row.joiningDate || Date.now()),
                        });
                        success++;
                    }
                    catch (error) {
                        failed++;
                        errors.push(`${row.employeeCode}: ${error.message}`);
                    }
                }
                // Delete the uploaded file
                fs_1.default.unlinkSync(filePath);
                resolve({ success, failed, errors });
            })
                .on('error', (error) => {
                reject(error);
            });
        });
    }
}
exports.EmployeeService = EmployeeService;
//# sourceMappingURL=employee.service.js.map