import { AttendanceRecord, IAttendanceRecord } from './attendance.model';
import { Employee } from '../employees/employee.model';
import { AppError } from '../../middleware/errorHandler';

export class AttendanceService {
  static async clockIn(
    organizationId: string,
    employeeId: string,
    notes?: string
  ): Promise<IAttendanceRecord> {
    const employee = await Employee.findOne({ organizationId, _id: employeeId });
    if (!employee) throw new AppError('Employee not found', 404);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let record = await AttendanceRecord.findOne({ organizationId, employeeId, date: today });

    if (!record) {
      record = await AttendanceRecord.create({
        organizationId,
        employeeId,
        date: today,
        clockIn: new Date(),
        status: 'PRESENT',
        notes,
      });
    } else {
      if (record.clockIn) throw new AppError('Already clocked in', 400);
      record.clockIn = new Date();
      record.status = 'PRESENT';
      await record.save();
    }

    return record;
  }

  static async clockOut(
    organizationId: string,
    employeeId: string,
    notes?: string
  ): Promise<IAttendanceRecord> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const record = await AttendanceRecord.findOne({ organizationId, employeeId, date: today });
    if (!record) throw new AppError('No clock-in found for today', 404);
    if (!record.clockIn) throw new AppError('Not clocked in yet', 400);
    if (record.clockOut) throw new AppError('Already clocked out', 400);

    record.clockOut = new Date();
    if (record.clockIn) {
      record.totalHours =
        (record.clockOut.getTime() - record.clockIn.getTime()) / (1000 * 60 * 60);
    }
    if (notes) record.notes = notes;
    await record.save();

    return record;
  }

  static async getRecords(organizationId: string, filters: any = {}): Promise<{ records: IAttendanceRecord[]; total: number }> {
    const query: any = { organizationId };
    if (filters.employeeId) query.employeeId = filters.employeeId;
    if (filters.status) query.status = filters.status;
    if (filters.startDate && filters.endDate) {
      query.date = { $gte: new Date(filters.startDate), $lte: new Date(filters.endDate) };
    }

    const page = parseInt(filters.page) || 1;
    const limit = parseInt(filters.limit) || 20;
    const skip = (page - 1) * limit;

    const records = await AttendanceRecord.find(query)
      .populate('employeeId', 'firstName lastName employeeCode')
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit);

    const total = await AttendanceRecord.countDocuments(query);
    return { records, total };
  }
}
