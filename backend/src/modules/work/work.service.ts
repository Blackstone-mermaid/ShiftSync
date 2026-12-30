import { WorkItem, IWorkItem } from './work.model';
import { Project } from '../projects/project.model';
import { Skill } from '../skills/skill.model';
import { Assignment } from '../assignments/assignment.model';
import { AppError } from '../../middleware/errorHandler';

export class WorkService {
  static async createWorkItem(
    organizationId: string,
    workData: any
  ): Promise<IWorkItem> {
    // Verify project exists
    const project = await Project.findOne({
      organizationId,
      _id: workData.projectId,
    });

    if (!project) {
      throw new AppError('Project not found', 404);
    }

    // Verify skills exist
    if (workData.requiredSkills && workData.requiredSkills.length > 0) {
      const skills = await Skill.find({
        organizationId,
        _id: { $in: workData.requiredSkills },
      });

      if (skills.length !== workData.requiredSkills.length) {
        throw new AppError('One or more skills not found', 404);
      }
    }

    // Verify dependencies exist
    if (workData.dependencies && workData.dependencies.length > 0) {
      const dependencies = await WorkItem.find({
        organizationId,
        _id: { $in: workData.dependencies },
      });

      if (dependencies.length !== workData.dependencies.length) {
        throw new AppError('One or more dependencies not found', 404);
      }
    }

    const workItem = await WorkItem.create({
      organizationId,
      ...workData,
    });

    return workItem;
  }

  static async getWorkItems(
    organizationId: string,
    filters: any = {}
  ): Promise<{ workItems: IWorkItem[]; total: number }> {
    const query: any = { organizationId };

    if (filters.projectId) {
      query.projectId = filters.projectId;
    }

    if (filters.status) {
      query.status = filters.status;
    }

    if (filters.priority) {
      query.priority = filters.priority;
    }

    if (filters.search) {
      query.$or = [
        { title: { $regex: filters.search, $options: 'i' } },
        { description: { $regex: filters.search, $options: 'i' } },
      ];
    }

    const page = parseInt(filters.page) || 1;
    const limit = parseInt(filters.limit) || 10;
    const skip = (page - 1) * limit;

    const workItems = await WorkItem.find(query)
      .populate('projectId', 'name code')
      .populate('requiredSkills', 'name category')
      .populate('dependencies', 'title status')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await WorkItem.countDocuments(query);

    return { workItems, total };
  }

  static async getWorkItemById(
    organizationId: string,
    workItemId: string
  ): Promise<IWorkItem> {
    const workItem = await WorkItem.findOne({
      organizationId,
      _id: workItemId,
    })
      .populate('projectId')
      .populate('requiredSkills')
      .populate('dependencies')
      .populate('assignedEmployees', 'firstName lastName employeeCode');

    if (!workItem) {
      throw new AppError('Work item not found', 404);
    }

    return workItem;
  }

  static async updateWorkItem(
    organizationId: string,
    workItemId: string,
    updateData: any
  ): Promise<IWorkItem> {
    const workItem = await WorkItem.findOneAndUpdate(
      { organizationId, _id: workItemId },
      updateData,
      { new: true, runValidators: true }
    ).populate('projectId');

    if (!workItem) {
      throw new AppError('Work item not found', 404);
    }

    return workItem;
  }

  static async deleteWorkItem(
    organizationId: string,
    workItemId: string
  ): Promise<void> {
    const workItem = await WorkItem.findOneAndDelete({
      organizationId,
      _id: workItemId,
    });

    if (!workItem) {
      throw new AppError('Work item not found', 404);
    }
  }

  static async getMyWork(
    organizationId: string,
    employeeId: string,
    filters: any = {}
  ): Promise<{ workItems: IWorkItem[]; total: number }> {
    const query: any = { organizationId };

    // Get work items assigned to this employee through assignments
    const assignments = await Assignment.find({
      organizationId,
      employeeId,
      status: { $in: ['ASSIGNED', 'IN_PROGRESS'] },
    }).distinct('workItemId');

    query._id = { $in: assignments };

    if (filters.status) {
      query.status = filters.status;
    }

    const workItems = await WorkItem.find(query)
      .populate('projectId', 'name code')
      .populate('requiredSkills', 'name category')
      .sort({ deadline: 1 });

    const total = workItems.length;

    return { workItems, total };
  }
}
