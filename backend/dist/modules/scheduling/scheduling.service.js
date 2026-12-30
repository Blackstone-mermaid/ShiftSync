"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchedulingService = void 0;
const schedule_model_1 = require("./schedule.model");
const work_model_1 = require("../work/work.model");
const employee_model_1 = require("../employees/employee.model");
const assignment_model_1 = require("../assignments/assignment.model");
const errorHandler_1 = require("../../middleware/errorHandler");
class SchedulingService {
    static async generateSchedule(organizationId, scheduleData, userId) {
        const { startDate, endDate, algorithm, constraints } = scheduleData;
        // Get work items to schedule
        const workItems = await work_model_1.WorkItem.find({
            organizationId,
            status: { $in: ['PENDING', 'ASSIGNED'] },
        });
        if (workItems.length === 0) {
            throw new errorHandler_1.AppError('No work items to schedule', 400);
        }
        // Get employees
        const employees = await employee_model_1.Employee.find({
            organizationId,
            status: 'ACTIVE',
        }).populate('skills');
        // Generate assignments based on algorithm
        let result;
        switch (algorithm) {
            case 'RANDOM':
                result = await this.randomAssignment(organizationId, workItems, employees, startDate, endDate, constraints);
                break;
            case 'GREEDY':
                result = await this.greedyAssignment(organizationId, workItems, employees, startDate, endDate, constraints);
                break;
            case 'ORTOOLS':
                result = await this.orToolsAssignment(organizationId, workItems, employees, startDate, endDate, constraints);
                break;
            default:
                throw new errorHandler_1.AppError('Invalid algorithm', 400);
        }
        // Get latest version
        const latestSchedule = await schedule_model_1.Schedule.findOne({ organizationId }).sort({ version: -1 });
        const newVersion = latestSchedule ? latestSchedule.version + 1 : 1;
        // Create schedule
        const schedule = await schedule_model_1.Schedule.create({
            organizationId,
            version: newVersion,
            name: `Schedule ${newVersion}`,
            startDate: new Date(startDate),
            endDate: new Date(endDate),
            algorithm,
            constraints,
            metrics: result.metrics,
            createdBy: userId,
            status: 'DRAFT',
        });
        // Create assignments
        const assignments = await assignment_model_1.Assignment.insertMany(result.assignments.map((a) => ({
            ...a,
            organizationId,
            scheduleVersionId: schedule._id,
            assignedBy: userId,
        })));
        return schedule;
    }
    static async randomAssignment(organizationId, workItems, employees, startDate, endDate, constraints) {
        const assignments = [];
        const unassigned = [];
        for (const workItem of workItems) {
            // Get eligible employees (simplified - in production, check skills, availability, etc.)
            const eligibleEmployees = employees.filter((emp) => {
                const hasSkills = workItem.requiredSkills.every((skillId) => emp.skills.some((skill) => skill._id.toString() === skillId.toString()));
                return hasSkills;
            });
            if (eligibleEmployees.length === 0) {
                unassigned.push(workItem._id.toString());
                continue;
            }
            // Random selection
            const randomIndex = Math.floor(Math.random() * eligibleEmployees.length);
            const selectedEmployee = eligibleEmployees[randomIndex];
            // Calculate schedule time (simplified)
            const scheduledStart = new Date(workItem.deadline);
            scheduledStart.setHours(scheduledStart.getHours() - workItem.estimatedDuration);
            const scheduledEnd = new Date(workItem.deadline);
            assignments.push({
                workItemId: workItem._id,
                employeeId: selectedEmployee._id,
                scheduledStart,
                scheduledEnd,
                status: 'ASSIGNED',
                isLocked: false,
            });
        }
        return {
            assignments,
            metrics: {
                totalAssignments: assignments.length,
                assignedWorkItems: workItems.length - unassigned.length,
                unassignedWorkItems: unassigned.length,
                coverage: ((workItems.length - unassigned.length) / workItems.length) * 100,
                averageUtilization: 0, // Simplified
            },
            unassigned,
        };
    }
    static async greedyAssignment(organizationId, workItems, employees, startDate, endDate, constraints) {
        // Sort by priority and deadline
        const sortedWorkItems = [...workItems].sort((a, b) => {
            const priorityOrder = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };
            const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority];
            if (priorityDiff !== 0)
                return priorityDiff;
            return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
        });
        const assignments = [];
        const unassigned = [];
        const employeeWorkload = new Map();
        // Initialize workload
        employees.forEach((emp) => employeeWorkload.set(emp._id.toString(), 0));
        for (const workItem of sortedWorkItems) {
            // Get eligible employees
            const eligibleEmployees = employees.filter((emp) => {
                const hasSkills = workItem.requiredSkills.every((skillId) => emp.skills.some((skill) => skill._id.toString() === skillId.toString()));
                const currentWorkload = employeeWorkload.get(emp._id.toString()) || 0;
                return hasSkills && currentWorkload < constraints.maxWorkingHours * 5; // Simplified weekly limit
            });
            if (eligibleEmployees.length === 0) {
                unassigned.push(workItem._id.toString());
                continue;
            }
            // Select employee with lowest workload
            eligibleEmployees.sort((a, b) => {
                const workloadA = employeeWorkload.get(a._id.toString()) || 0;
                const workloadB = employeeWorkload.get(b._id.toString()) || 0;
                return workloadA - workloadB;
            });
            const selectedEmployee = eligibleEmployees[0];
            // Update workload
            employeeWorkload.set(selectedEmployee._id.toString(), (employeeWorkload.get(selectedEmployee._id.toString()) || 0) + workItem.estimatedDuration);
            // Calculate schedule time
            const scheduledStart = new Date(workItem.deadline);
            scheduledStart.setHours(scheduledStart.getHours() - workItem.estimatedDuration);
            const scheduledEnd = new Date(workItem.deadline);
            assignments.push({
                workItemId: workItem._id,
                employeeId: selectedEmployee._id,
                scheduledStart,
                scheduledEnd,
                status: 'ASSIGNED',
                isLocked: false,
            });
        }
        return {
            assignments,
            metrics: {
                totalAssignments: assignments.length,
                assignedWorkItems: workItems.length - unassigned.length,
                unassignedWorkItems: unassigned.length,
                coverage: ((workItems.length - unassigned.length) / workItems.length) * 100,
                averageUtilization: Array.from(employeeWorkload.values()).reduce((a, b) => a + b, 0) / employees.length,
            },
            unassigned,
        };
    }
    static async orToolsAssignment(organizationId, workItems, employees, startDate, endDate, constraints) {
        // For now, fallback to greedy as OR-Tools requires Python service
        // In production, this would call the Python FastAPI service
        return this.greedyAssignment(organizationId, workItems, employees, startDate, endDate, constraints);
    }
    static async publishSchedule(organizationId, scheduleId, userId) {
        const schedule = await schedule_model_1.Schedule.findOne({
            organizationId,
            _id: scheduleId,
        });
        if (!schedule) {
            throw new errorHandler_1.AppError('Schedule not found', 404);
        }
        if (schedule.status !== 'DRAFT') {
            throw new errorHandler_1.AppError('Schedule has already been published', 400);
        }
        schedule.status = 'PUBLISHED';
        schedule.publishedBy = userId;
        schedule.publishedAt = new Date();
        await schedule.save();
        // Update work item statuses
        const assignments = await assignment_model_1.Assignment.find({ scheduleVersionId: scheduleId });
        const workItemIds = assignments.map((a) => a.workItemId);
        await work_model_1.WorkItem.updateMany({ _id: { $in: workItemIds } }, { status: 'ASSIGNED' });
        return schedule;
    }
    static async getSchedules(organizationId) {
        return schedule_model_1.Schedule.find({ organizationId })
            .populate('createdBy', 'firstName lastName')
            .populate('publishedBy', 'firstName lastName')
            .sort({ version: -1 });
    }
}
exports.SchedulingService = SchedulingService;
//# sourceMappingURL=scheduling.service.js.map