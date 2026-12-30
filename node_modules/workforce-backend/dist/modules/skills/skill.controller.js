"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkillController = void 0;
const skill_service_1 = require("./skill.service");
class SkillController {
    static async createSkill(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const skillData = req.body;
            const skill = await skill_service_1.SkillService.createSkill(organizationId, skillData);
            res.status(201).json({
                success: true,
                data: skill,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getSkills(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const filters = req.query;
            const result = await skill_service_1.SkillService.getSkills(organizationId, filters);
            res.status(200).json({
                success: true,
                data: result.skills,
                total: result.total,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getSkillById(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            const skill = await skill_service_1.SkillService.getSkillById(organizationId, id);
            res.status(200).json({
                success: true,
                data: skill,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async updateSkill(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            const updateData = req.body;
            const skill = await skill_service_1.SkillService.updateSkill(organizationId, id, updateData);
            res.status(200).json({
                success: true,
                data: skill,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async deleteSkill(req, res, next) {
        try {
            const organizationId = req.organizationId;
            const { id } = req.params;
            await skill_service_1.SkillService.deleteSkill(organizationId, id);
            res.status(200).json({
                success: true,
                message: 'Skill deleted successfully',
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.SkillController = SkillController;
//# sourceMappingURL=skill.controller.js.map