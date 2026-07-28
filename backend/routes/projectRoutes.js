import { Router } from 'express';
import * as ctrl from '../controllers/projectController.js';
import { protect, requireAdmin } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = Router();

router.get('/', ctrl.getProjects);
router.get('/:slug', ctrl.getProjectBySlug);
router.post('/', protect, requireAdmin, upload.single('image'), ctrl.createProject);
router.put('/:id', protect, requireAdmin, upload.single('image'), ctrl.updateProject);
router.delete('/:id', protect, requireAdmin, ctrl.deleteProject);

export default router;
