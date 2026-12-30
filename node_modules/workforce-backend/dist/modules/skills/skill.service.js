"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkillService = void 0;
const skill_model_1 = require("./skill.model");
const errorHandler_1 = require("../../middleware/errorHandler");
class SkillService {
    static async createSkill(organizationId, skillData) {
        const skill = await skill_model_1.Skill.create({
            organizationId,
            ...skillData,
        });
        return skill;
    }
    static async getSkills(organizationId, filters = {}) {
        const query = { organizationId };
        if (filters.category) {
            query.category = filters.category;
        }
        if (filters.status) {
            query.status = filters.status;
        }
        if (filters.search) {
            query.$or = [
                { name: { $regex: filters.search, $options: 'i' } },
                { description: { $regex: filters.search, $options: 'i' } },
            ];
        }
        const skills = await skill_model_1.Skill.find(query).sort({ name: 1 });
        const total = await skill_model_1.Skill.countDocuments(query);
        return { skills, total };
    }
    static async getSkillById(organizationId, skillId) {
        const skill = await skill_model_1.Skill.findOne({
            organizationId,
            _id: skillId,
        });
        if (!skill) {
            throw new errorHandler_1.AppError('Skill not found', 404);
        }
        return skill;
    }
    static async updateSkill(organizationId, skillId, updateData) {
        const skill = await skill_model_1.Skill.findOneAndUpdate({ organizationId, _id: skillId }, updateData, { new: true, runValidators: true });
        if (!skill) {
            throw new errorHandler_1.AppError('Skill not found', 404);
        }
        return skill;
    }
    static async deleteSkill(organizationId, skillId) {
        const skill = await skill_model_1.Skill.findOneAndDelete({
            organizationId,
            _id: skillId,
        });
        if (!skill) {
            throw new errorHandler_1.AppError('Skill not found', 404);
        }
    }
}
exports.SkillService = SkillService;
//# sourceMappingURL=skill.service.js.map