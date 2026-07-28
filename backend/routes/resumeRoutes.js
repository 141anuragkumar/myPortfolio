import { Router } from 'express';
import * as ctrl from '../controllers/resumeController.js';
import { protect, requireAdmin } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = Router();

router.get('/', ctrl.getResume);
router.get('/download', ctrl.downloadResume);
router.post('/', protect, requireAdmin, upload.single('resume'), ctrl.uploadResume);

export default router;
