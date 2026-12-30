import { Employee } from '../employees/employee.model';
import { Project } from '../projects/project.model';
import { WorkItem } from '../work/work.model';
import { LeaveRequest } from '../leaves/leave.model';
import { Assignment } from '../assignments/assignment.model';
import { ProgressSubmission } from '../progress/progress.model';
import { Department } from '../departments/department.model';

export class AnalyticsService {
  static async getOverview(organizationId: string): Promise<any> {
    const [
      totalEmployees,
      activeProjects,
      pendingLeave,
      pendingProgress,
      activeTasks,
    ] = await Promise.all([
      Employee.countDocuments({ organizationId, status: 'ACTIVE' }),
      Project.countDocuments({ organizationId, status: 'ACTIVE' }),
      LeaveRequest.countDocuments({ organizationId, status: 'PENDING' }),
      ProgressSubmission.countDocuments({ organizationId, status: 'PENDING' }),
      WorkItem.countDocuments({ organizationId, status: { $in: ['ASSIGNED', 'IN_PROGRESS'] } }),
    ]);

    return {
      totalEmployees,
      activeProjects,
      pendingApprovals: pendingLeave + pendingProgress,
      activeTasks,
      scheduleCoverage: 94, // Placeholder - calculate from actual assignments
    };
  }

  static async getWorkforceDistribution(organizationId: string): Promise<any> {
    const departments = await Department.find({ organizationId, status: 'ACTIVE' });
    
    const distribution = await Promise.all(
      departments.map(async (dept) => {
        const count = await Employee.countDocuments({
          organizationId,
          departmentId: dept._id,
          status: 'ACTIVE',
        });
        return {
          department: dept.name,
          count,
        };
      })
    );

    return distribution;
  }

  static async getWorkloadDistribution(organizationId: string): Promise<any> {
    const employees = await Employee.find({ organizationId, status: 'ACTIVE' });
    
    const workload = await Promise.all(
      employees.map(async (emp) => {
        const assignments = await Assignment.countDocuments({
          organizationId,
          employeeId: emp._id,
          status: { $in: ['ASSIGNED', 'IN_PROGRESS'] },
        });
        
        return {
          employeeId: emp._id,
          name: `${emp.firstName} ${emp.lastName}`,
          department: emp.departmentId,
          assignments,
        };
      })
    );

    // Calculate distribution
    const high = workload.filter((w) => w.assignments >= 5).length;
    const moderate = workload.filter((w) => w.assignments >= 3 && w.assignments < 5).length;
    const low = workload.filter((w) => w.assignments < 3).length;
    const total = workload.length;

    return {
      high: high / total,
      moderate: moderate / total,
      low: low / total,
      details: workload,
    };
  }

  static async getProjectProgress(organizationId: string): Promise<any> {
    const projects = await Project.find({ organizationId, status: 'ACTIVE' });
    
    const progress = projects.map((proj) => ({
      projectId: proj._id,
      name: proj.name,
      progress: proj.progress,
      status: proj.status,
      deadline: proj.endDate,
    }));

    const completed = progress.filter((p) => p.progress === 100).length;
    const inProgress = progress.filter((p) => p.progress > 0 && p.progress < 100).length;
    const notStarted = progress.filter((p) => p.progress === 0).length;
    const total = progress.length;

    return {
      completed: completed / total,
      inProgress: inProgress / total,
      notStarted: notStarted / total,
      details: progress,
    };
  }

  static async getLeaveTrends(organizationId: string, months: number = 6): Promise<any> {
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - months);

    const leaveRequests = await LeaveRequest.find({
      organizationId,
      createdAt: { $gte: startDate },
    });

    const monthlyData = new Array(months).fill(0).map((_, i) => {
      const monthDate = new Date();
      monthDate.setMonth(monthDate.getMonth() - (months - 1 - i));
      
      const monthRequests = leaveRequests.filter((req) => {
        const reqDate = new Date(req.createdAt);
        return (
          reqDate.getMonth() === monthDate.getMonth() &&
          reqDate.getFullYear() === monthDate.getFullYear()
        );
      });

      return {
        month: monthDate.toLocaleString('default', { month: 'short' }),
        approved: monthRequests.filter((r) => r.status === 'APPROVED').length,
        pending: monthRequests.filter((r) => r.status === 'PENDING').length,
        rejected: monthRequests.filter((r) => r.status === 'REJECTED').length,
      };
    });

    return monthlyData;
  }

  static async getTaskCompletionTrends(organizationId: string, months: number = 6): Promise<any> {
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - months);

    const completedTasks = await WorkItem.find({
      organizationId,
      status: 'COMPLETED',
      updatedAt: { $gte: startDate },
    });

    const monthlyData = new Array(months).fill(0).map((_, i) => {
      const monthDate = new Date();
      monthDate.setMonth(monthDate.getMonth() - (months - 1 - i));
      
      const monthTasks = completedTasks.filter((task) => {
        const taskDate = new Date(task.updatedAt);
        return (
          taskDate.getMonth() === monthDate.getMonth() &&
          taskDate.getFullYear() === monthDate.getFullYear()
        );
      });

      return {
        month: monthDate.toLocaleString('default', { month: 'short' }),
        completed: monthTasks.length,
      };
    });

    return monthlyData;
  }

  static async getDepartmentCapacity(organizationId: string): Promise<any> {
    const departments = await Department.find({ organizationId, status: 'ACTIVE' });
    
    const capacity = await Promise.all(
      departments.map(async (dept) => {
        const employees = await Employee.countDocuments({
          organizationId,
          departmentId: dept._id,
          status: 'ACTIVE',
        });

        const assignments = await Assignment.countDocuments({
          organizationId,
          status: { $in: ['ASSIGNED', 'IN_PROGRESS'] },
        }).populate('employeeId');

        // Simplified capacity calculation
        const utilization = Math.min(100, (assignments / (employees * 5)) * 100);

        return {
          department: dept.name,
          employees,
          assignments,
          utilization: Math.round(utilization),
        };
      })
    );

    return capacity;
  }
}
