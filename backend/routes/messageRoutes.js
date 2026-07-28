import { Router } from 'express';
import { body } from 'express-validator';
import * as ctrl from '../controllers/messageController.js';
import { protect, requireAdmin } from '../middleware/auth.js';
import validate from '../middleware/validate.js';

const router = Router();

router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('A valid email is required'),
    body('subject').trim().notEmpty().withMessage('Subject is required'),
    body('message').trim().isLength({ min: 10 }).withMessage('Message must be at least 10 characters'),
  ],
  validate,
  ctrl.createMessage
);
router.get('/', protect, requireAdmin, ctrl.getMessages);
router.delete('/:id', protect, requireAdmin, ctrl.deleteMessage);

export default router;
