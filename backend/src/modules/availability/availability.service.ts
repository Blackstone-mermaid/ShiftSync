import { EmployeeAvailability, IEmployeeAvailability } from './availability.model';
import { Employee } from '../employees/employee.model';
import { AppError } from '../../middleware/errorHandler';

export class AvailabilityService {
  static async setAvailability(
    organizationId: string,
    availabilityData: any,
    employeeId: string
  ): Promise<IEmployeeAvailability> {
    const employee = await Employee.findOne({
      organizationId,
      _id: employeeId,
    });

    if (!employee) {
      throw new AppError('Employee not found', 404);
    }

    const availability = await EmployeeAvailability.create({
      organizationId,
      employeeId,
      ...availabilityData,
    });

    return availability;
  }

  static async getAvailability(
    organizationId: string,
    filters: any = {}
  ): Promise<{ availability: IEmployeeAvailability[]; total: number }> {
    const query: any = { organizationId };

    if (filters.employeeId) {
      query.employeeId = filters.employeeId;
    }

    if (filters.startDate && filters.endDate) {
      query.date = {
        $gte: new Date(filters.startDate),
        $lte: new Date(filters.endDate),
      };
    }

    const availability = await EmployeeAvailability.find(query)
      .populate('employeeId', 'firstName lastName employeeCode')
      .sort({ date: 1 });

    const total = await EmployeeAvailability.countDocuments(query);

    return { availability, total };
  }

  static async updateAvailability(
    organizationId: string,
    availabilityId: string,
    updateData: any
  ): Promise<IEmployeeAvailability> {
    const availability = await EmployeeAvailability.findOneAndUpdate(
      { organizationId, _id: availabilityId },
      updateData,
      { new: true, runValidators: true }
    );

    if (!availability) {
      throw new AppError('Availability not found', 404);
    }

    return availability;
  }

  static async deleteAvailability(
    organizationId: string,
    availabilityId: string
  ): Promise<void> {
    const availability = await EmployeeAvailability.findOneAndDelete({
      organizationId,
      _id: availabilityId,
    });

    if (!availability) {
      throw new AppError('Availability not found', 404);
    }
  }
}
