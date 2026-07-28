import { Router } from 'express';
import * as ctrl from '../controllers/galleryController.js';
import { protect, requireAdmin } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = Router();

router.get('/', ctrl.getGallery);
router.post('/', protect, requireAdmin, upload.single('image'), ctrl.createGalleryItem);
router.put('/:id', protect, requireAdmin, upload.single('image'), ctrl.updateGalleryItem);
router.delete('/:id', protect, requireAdmin, ctrl.deleteGalleryItem);

export default router;
