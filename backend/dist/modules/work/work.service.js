"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkService = void 0;
const work_model_1 = require("./work.model");
const project_model_1 = require("../projects/project.model");
const skill_model_1 = require("../skills/skill.model");
const assignment_model_1 = require("../assignments/assignment.model");
const errorHandler_1 = require("../../middleware/errorHandler");
class WorkService {
    static async createWorkItem(organizationId, workData) {
        // Verify project exists
        const project = await project_model_1.Project.findOne({
            organizationId,
            _id: workData.projectId,
        });
        if (!project) {
            throw new errorHandler_1.AppError('Project not found', 404);
        }
        // Verify skills exist
        if (workData.requiredSkills && workData.requiredSkills.length > 0) {
            const skills = await skill_model_1.Skill.find({
                organizationId,
                _id: { $in: workData.requiredSkills },
            });
            if (skills.length !== workData.requiredSkills.length) {
                throw new errorHandler_1.AppError('One or more skills not found', 404);
            }
        }
        // Verify dependencies exist
        if (workData.dependencies && workData.dependencies.length > 0) {
            const dependencies = await work_model_1.WorkItem.find({
                organizationId,
                _id: { $in: workData.dependencies },
            });
            if (dependencies.length !== workData.dependencies.length) {
                throw new errorHandler_1.AppError('One or more dependencies not found', 404);
            }
        }
        const workItem = await work_model_1.WorkItem.create({
            organizationId,
            ...workData,
        });
        return workItem;
    }
    static async getWorkItems(organizationId, filters = {}) {
        const query = { organizationId };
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
        const workItems = await work_model_1.WorkItem.find(query)
            .populate('projectId', 'name code')
            .populate('requiredSkills', 'name category')
            .populate('dependencies', 'title status')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
        const total = await work_model_1.WorkItem.countDocuments(query);
        return { workItems, total };
    }
    static async getWorkItemById(organizationId, workItemId) {
        const workItem = await work_model_1.WorkItem.findOne({
            organizationId,
            _id: workItemId,
        })
            .populate('projectId')
            .populate('requiredSkills')
            .populate('dependencies')
            .populate('assignedEmployees', 'firstName lastName employeeCode');
        if (!workItem) {
            throw new errorHandler_1.AppError('Work item not found', 404);
        }
        return workItem;
    }
    static async updateWorkItem(organizationId, workItemId, updateData) {
        const workItem = await work_model_1.WorkItem.findOneAndUpdate({ organizationId, _id: workItemId }, updateData, { new: true, runValidators: true }).populate('projectId');
        if (!workItem) {
            throw new errorHandler_1.AppError('Work item not found', 404);
        }
        return workItem;
    }
    static async deleteWorkItem(organizationId, workItemId) {
        const workItem = await work_model_1.WorkItem.findOneAndDelete({
            organizationId,
            _id: workItemId,
        });
        if (!workItem) {
            throw new errorHandler_1.AppError('Work item not found', 404);
        }
    }
    static async getMyWork(organizationId, employeeId, filters = {}) {
        const query = { organizationId };
        // Get work items assigned to this employee through assignments
        const assignments = await assignment_model_1.Assignment.find({
            organizationId,
            employeeId,
            status: { $in: ['ASSIGNED', 'IN_PROGRESS'] },
        }).distinct('workItemId');
        query._id = { $in: assignments };
        if (filters.status) {
            query.status = filters.status;
        }
        const workItems = await work_model_1.WorkItem.find(query)
            .populate('projectId', 'name code')
            .populate('requiredSkills', 'name category')
            .sort({ deadline: 1 });
        const total = workItems.length;
        return { workItems, total };
    }
}
exports.WorkService = WorkService;
//# sourceMappingURL=work.service.js.map