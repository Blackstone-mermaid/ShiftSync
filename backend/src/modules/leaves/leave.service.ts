import { LeaveRequest, ILeaveRequest } from './leave.model';
import { Employee } from '../employees/employee.model';
import { EmployeeAvailability } from '../availability/availability.model';
import { AppError } from '../../middleware/errorHandler';

export class LeaveService {
  static async createLeaveRequest(
    organizationId: string,
    leaveData: any,
    employeeId: string
  ): Promise<ILeaveRequest> {
    // Verify employee exists
    const employee = await Employee.findOne({
      organizationId,
      _id: employeeId,
    });

    if (!employee) {
      throw new AppError('Employee not found', 404);
    }

    // Validate dates
    if (new Date(leaveData.startDate) > new Date(leaveData.endDate)) {
      throw new AppError('Start date must be before end date', 400);
    }

    const leaveRequest = await LeaveRequest.create({
      organizationId,
      employeeId,
      ...leaveData,
    });

    return leaveRequest;
  }

  static async getLeaveRequests(
    organizationId: string,
    filters: any = {}
  ): Promise<{ leaveRequests: ILeaveRequest[]; total: number }> {
    const query: any = { organizationId };

    if (filters.employeeId) {
      query.employeeId = filters.employeeId;
    }

    if (filters.status) {
      query.status = filters.status;
    }

    if (filters.leaveType) {
      query.leaveType = filters.leaveType;
    }

    const page = parseInt(filters.page) || 1;
    const limit = parseInt(filters.limit) || 10;
    const skip = (page - 1) * limit;

    const leaveRequests = await LeaveRequest.find(query)
      .populate('employeeId', 'firstName lastName employeeCode')
      .populate('reviewedBy', 'firstName lastName')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await LeaveRequest.countDocuments(query);

    return { leaveRequests, total };
  }

  static async approveLeaveRequest(
    organizationId: string,
    leaveRequestId: string,
    reviewerId: string,
    comment?: string
  ): Promise<ILeaveRequest> {
    const leaveRequest = await LeaveRequest.findOne({
      organizationId,
      _id: leaveRequestId,
    });

    if (!leaveRequest) {
      throw new AppError('Leave request not found', 404);
    }

    if (leaveRequest.status !== 'PENDING') {
      throw new AppError('Leave request has already been processed', 400);
    }

    leaveRequest.status = 'APPROVED';
    leaveRequest.reviewedBy = reviewerId as any;
    leaveRequest.reviewedAt = new Date();
    leaveRequest.reviewComment = comment;

    await leaveRequest.save();

    // Update employee availability
    const startDate = new Date(leaveRequest.startDate);
    const endDate = new Date(leaveRequest.endDate);
    const currentDate = new Date(startDate);

    while (currentDate <= endDate) {
      await EmployeeAvailability.create({
        organizationId,
        employeeId: leaveRequest.employeeId,
        date: new Date(currentDate),
        startTime: '00:00',
        endTime: '23:59',
        status: 'ON_LEAVE',
        notes: 'Approved leave',
      });

      currentDate.setDate(currentDate.getDate() + 1);
    }

    return leaveRequest;
  }

  static async rejectLeaveRequest(
    organizationId: string,
    leaveRequestId: string,
    reviewerId: string,
    comment?: string
  ): Promise<ILeaveRequest> {
    const leaveRequest = await LeaveRequest.findOne({
      organizationId,
      _id: leaveRequestId,
    });

    if (!leaveRequest) {
      throw new AppError('Leave request not found', 404);
    }

    if (leaveRequest.status !== 'PENDING') {
      throw new AppError('Leave request has already been processed', 400);
    }

    leaveRequest.status = 'REJECTED';
    leaveRequest.reviewedBy = reviewerId as any;
    leaveRequest.reviewedAt = new Date();
    leaveRequest.reviewComment = comment;

    await leaveRequest.save();

    return leaveRequest;
  }

  static async cancelLeaveRequest(
    organizationId: string,
    leaveRequestId: string,
    employeeId: string
  ): Promise<ILeaveRequest> {
    const leaveRequest = await LeaveRequest.findOne({
      organizationId,
      _id: leaveRequestId,
      employeeId,
    });

    if (!leaveRequest) {
      throw new AppError('Leave request not found', 404);
    }

    if (leaveRequest.status === 'APPROVED') {
      throw new AppError('Cannot cancel approved leave request', 400);
    }

    leaveRequest.status = 'CANCELLED';
    await leaveRequest.save();

    return leaveRequest;
  }
}
