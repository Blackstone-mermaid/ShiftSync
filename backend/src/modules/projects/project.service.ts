import { Project, IProject } from './project.model';
import { Department } from '../departments/department.model';
import { Employee } from '../employees/employee.model';
import { AppError } from '../../middleware/errorHandler';

export class ProjectService {
  static async createProject(
    organizationId: string,
    projectData: any
  ): Promise<IProject> {
    // Verify department exists
    const department = await Department.findOne({
      organizationId,
      _id: projectData.departmentId,
    });

    if (!department) {
      throw new AppError('Department not found', 404);
    }

    // Verify manager exists
    const manager = await Employee.findOne({
      organizationId,
      _id: projectData.managerId,
    });

    if (!manager) {
      throw new AppError('Manager not found', 404);
    }

    const project = await Project.create({
      organizationId,
      ...projectData,
    });

    return project;
  }

  static async getProjects(
    organizationId: string,
    filters: any = {}
  ): Promise<{ projects: IProject[]; total: number }> {
    const query: any = { organizationId };

    if (filters.departmentId) {
      query.departmentId = filters.departmentId;
    }

    if (filters.status) {
      query.status = filters.status;
    }

    if (filters.managerId) {
      query.managerId = filters.managerId;
    }

    if (filters.search) {
      query.$or = [
        { name: { $regex: filters.search, $options: 'i' } },
        { code: { $regex: filters.search, $options: 'i' } },
      ];
    }

    const page = parseInt(filters.page) || 1;
    const limit = parseInt(filters.limit) || 10;
    const skip = (page - 1) * limit;

    const projects = await Project.find(query)
      .populate('departmentId', 'name code')
      .populate('managerId', 'firstName lastName employeeCode')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Project.countDocuments(query);

    return { projects, total };
  }

  static async getProjectById(
    organizationId: string,
    projectId: string
  ): Promise<IProject> {
    const project = await Project.findOne({
      organizationId,
      _id: projectId,
    })
      .populate('departmentId')
      .populate('managerId', 'firstName lastName employeeCode');

    if (!project) {
      throw new AppError('Project not found', 404);
    }

    return project;
  }

  static async updateProject(
    organizationId: string,
    projectId: string,
    updateData: any
  ): Promise<IProject> {
    const project = await Project.findOneAndUpdate(
      { organizationId, _id: projectId },
      updateData,
      { new: true, runValidators: true }
    ).populate('departmentId');

    if (!project) {
      throw new AppError('Project not found', 404);
    }

    return project;
  }

  static async deleteProject(
    organizationId: string,
    projectId: string
  ): Promise<void> {
    const project = await Project.findOneAndDelete({
      organizationId,
      _id: projectId,
    });

    if (!project) {
      throw new AppError('Project not found', 404);
    }
  }

  static async updateProjectProgress(
    organizationId: string,
    projectId: string,
    progress: number
  ): Promise<IProject> {
    if (progress < 0 || progress > 100) {
      throw new AppError('Progress must be between 0 and 100', 400);
    }

    const project = await Project.findOneAndUpdate(
      { organizationId, _id: projectId },
      { progress },
      { new: true }
    );

    if (!project) {
      throw new AppError('Project not found', 404);
    }

    return project;
  }
}
