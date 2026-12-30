"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const project_controller_1 = require("./project.controller");
const router = (0, express_1.Router)();
router.post('/', project_controller_1.ProjectController.createProject);
router.get('/', project_controller_1.ProjectController.getProjects);
router.get('/:id', project_controller_1.ProjectController.getProjectById);
router.put('/:id', project_controller_1.ProjectController.updateProject);
router.delete('/:id', project_controller_1.ProjectController.deleteProject);
router.patch('/:id/progress', project_controller_1.ProjectController.updateProgress);
exports.default = router;
//# sourceMappingURL=project.routes.js.map