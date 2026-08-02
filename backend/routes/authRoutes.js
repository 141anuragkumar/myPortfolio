import upload from '../middleware/upload.js' // for image 
import { Router } from 'express';
import { body } from 'express-validator';
import * as authController from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import validate from '../middleware/validate.js';


const router = Router();

router.post(
  '/register',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('A valid email is required'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
    body('inviteCode').notEmpty().withMessage('Invite code is required'),
  ],
  validate,
  authController.register
);

router.post(
  '/login',
  [body('email').isEmail().withMessage('A valid email is required'), body('password').notEmpty().withMessage('Password is required')],
  validate,
  authController.login
);

router.post('/logout', authController.logout);
router.get('/me', protect, authController.getMe);
router.put('/me', protect, authController.updateMe);
router.put(
  '/change-password',
  protect,
  [body('newPassword').isLength({ min: 8 }).withMessage('New password must be at least 8 characters')],
  validate,
  authController.changePassword
);
router.post('/forgot-password', [body('email').isEmail()], validate, authController.forgotPassword);
router.post(
  '/reset-password',
  [body('token').notEmpty(), body('password').isLength({ min: 8 })],
  validate,
  authController.resetPassword
);

router.get('/public-profile', authController.getPublicProfile);
router.post('/avatar', protect, upload.single('avatar'), authController.uploadAvatar);
export default router;
