import { Department, IDepartment } from './department.model';
import { Employee } from '../employees/employee.model';
import { AppError } from '../../middleware/errorHandler';

export class DepartmentService {
  static async createDepartment(
    organizationId: string,
    departmentData: any
  ): Promise<IDepartment> {
    const department = await Department.create({
      organizationId,
      ...departmentData,
    });

    return department;
  }

  static async getDepartments(
    organizationId: string,
    filters: any = {}
  ): Promise<{ departments: IDepartment[]; total: number }> {
    const query: any = { organizationId };

    if (filters.status) {
      query.status = filters.status;
    }

    const departments = await Department.find(query)
      .populate('headId', 'firstName lastName employeeCode')
      .sort({ name: 1 });

    const total = await Department.countDocuments(query);

    return { departments, total };
  }

  static async getDepartmentById(
    organizationId: string,
    departmentId: string
  ): Promise<IDepartment> {
    const department = await Department.findOne({
      organizationId,
      _id: departmentId,
    }).populate('headId');

    if (!department) {
      throw new AppError('Department not found', 404);
    }

    return department;
  }

  static async updateDepartment(
    organizationId: string,
    departmentId: string,
    updateData: any
  ): Promise<IDepartment> {
    const department = await Department.findOneAndUpdate(
      { organizationId, _id: departmentId },
      updateData,
      { new: true, runValidators: true }
    );

    if (!department) {
      throw new AppError('Department not found', 404);
    }

    return department;
  }

  static async deleteDepartment(
    organizationId: string,
    departmentId: string
  ): Promise<void> {
    // Check if department has employees
    const employeeCount = await Employee.countDocuments({
      organizationId,
      departmentId,
    });

    if (employeeCount > 0) {
      throw new AppError('Cannot delete department with assigned employees', 400);
    }

    const department = await Department.findOneAndDelete({
      organizationId,
      _id: departmentId,
    });

    if (!department) {
      throw new AppError('Department not found', 404);
    }
  }
}
