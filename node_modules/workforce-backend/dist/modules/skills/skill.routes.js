"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const skill_controller_1 = require("./skill.controller");
const router = (0, express_1.Router)();
router.post('/', skill_controller_1.SkillController.createSkill);
router.get('/', skill_controller_1.SkillController.getSkills);
router.get('/:id', skill_controller_1.SkillController.getSkillById);
router.put('/:id', skill_controller_1.SkillController.updateSkill);
router.delete('/:id', skill_controller_1.SkillController.deleteSkill);
exports.default = router;
//# sourceMappingURL=skill.routes.js.map