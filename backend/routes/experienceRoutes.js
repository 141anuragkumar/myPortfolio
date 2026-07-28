import { Router } from 'express';
import ctrl from '../controllers/experienceController.js';
import { protect, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', ctrl.getAll);
router.post('/', protect, requireAdmin, ctrl.create);
router.put('/:id', protect, requireAdmin, ctrl.update);
router.delete('/:id', protect, requireAdmin, ctrl.remove);

export default router;
