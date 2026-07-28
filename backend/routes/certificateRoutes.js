import { Router } from 'express';
import * as ctrl from '../controllers/certificateController.js';
import { protect, requireAdmin } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = Router();

router.get('/', ctrl.getCertificates);
router.post('/', protect, requireAdmin, upload.single('image'), ctrl.createCertificate);
router.put('/:id', protect, requireAdmin, upload.single('image'), ctrl.updateCertificate);
router.delete('/:id', protect, requireAdmin, ctrl.deleteCertificate);

export default router;
