import { Router } from 'express';
import { SkillController } from './skill.controller';

const router = Router();

router.post('/', SkillController.createSkill);
router.get('/', SkillController.getSkills);
router.get('/:id', SkillController.getSkillById);
router.put('/:id', SkillController.updateSkill);
router.delete('/:id', SkillController.deleteSkill);

export default router;
