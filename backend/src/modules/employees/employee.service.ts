import { Employee, IEmployee } from './employee.model';
import { Department } from '../departments/department.model';
import { Skill } from '../skills/skill.model';
import { User } from '../auth/user.model';
import { AuthService } from '../auth/auth.service';
import { AppError } from '../../middleware/errorHandler';
import csv from 'csv-parser';
import fs from 'fs';

export class EmployeeService {
  static async createEmployee(
    organizationId: string,
    employeeData: any,
    userId?: string
  ): Promise<IEmployee> {
    // Check if employee code already exists
    const existingEmployee = await Employee.findOne({
      organizationId,
      employeeCode: employeeData.employeeCode,
    });

    if (existingEmployee) {
      throw new AppError('Employee code already exists', 409);
    }

    // Verify department exists
    const department = await Department.findOne({
      organizationId,
      _id: employeeData.departmentId,
    });

    if (!department) {
      throw new AppError('Department not found', 404);
    }

    // Verify skills exist
    if (employeeData.skills && employeeData.skills.length > 0) {
      const skills = await Skill.find({
        organizationId,
        _id: { $in: employeeData.skills },
      });

      if (skills.length !== employeeData.skills.length) {
        throw new AppError('One or more skills not found', 404);
      }
    }

    // Create user if not provided
    let user;
    if (!userId) {
      const hashedPassword = await AuthService.hashPassword(employeeData.password || 'Password123!');
      
      user = await User.create({
        organizationId,
        email: employeeData.email,
        password: hashedPassword,
        role: employeeData.role || 'EMPLOYEE',
        status: 'ACTIVE',
      });

      userId = user._id.toString();
    }

    const employee = await Employee.create({
      organizationId,
      userId,
      ...employeeData,
    });

    return employee;
  }

  static async getEmployees(
    organizationId: string,
    filters: any = {}
  ): Promise<{ employees: IEmployee[]; total: number }> {
    const query: any = { organizationId };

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

    const employees = await Employee.find(query)
      .populate('departmentId', 'name code')
      .populate('managerId', 'firstName lastName employeeCode')
      .populate('skills', 'name category')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Employee.countDocuments(query);

    return { employees, total };
  }

  static async getEmployeeById(
    organizationId: string,
    employeeId: string
  ): Promise<IEmployee> {
    const employee = await Employee.findOne({
      organizationId,
      _id: employeeId,
    })
      .populate('departmentId')
      .populate('managerId', 'firstName lastName employeeCode')
      .populate('skills')
      .populate('userId', 'email role status');

    if (!employee) {
      throw new AppError('Employee not found', 404);
    }

    return employee;
  }

  static async updateEmployee(
    organizationId: string,
    employeeId: string,
    updateData: any
  ): Promise<IEmployee> {
    const employee = await Employee.findOneAndUpdate(
      { organizationId, _id: employeeId },
      updateData,
      { new: true, runValidators: true }
    ).populate('departmentId');

    if (!employee) {
      throw new AppError('Employee not found', 404);
    }

    return employee;
  }

  static async deleteEmployee(
    organizationId: string,
    employeeId: string
  ): Promise<void> {
    const employee = await Employee.findOneAndDelete({
      organizationId,
      _id: employeeId,
    });

    if (!employee) {
      throw new AppError('Employee not found', 404);
    }

    // Soft delete by setting status to TERMINATED
    employee.status = 'TERMINATED';
    employee.terminationDate = new Date();
    await employee.save();
  }

  static async importEmployeesFromCSV(
    organizationId: string,
    filePath: string
  ): Promise<{ success: number; failed: number; errors: string[] }> {
    const results: any[] = [];
    const errors: string[] = [];
    let success = 0;
    let failed = 0;

    return new Promise((resolve, reject) => {
      fs.createReadStream(filePath)
        .pipe(csv())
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
            } catch (error: any) {
              failed++;
              errors.push(`${row.employeeCode}: ${error.message}`);
            }
          }

          // Delete the uploaded file
          fs.unlinkSync(filePath);

          resolve({ success, failed, errors });
        })
        .on('error', (error) => {
          reject(error);
        });
    });
  }
}
