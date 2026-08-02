import crypto from 'crypto';
import User from '../models/User.js';
import { generateToken, setTokenCookie } from '../utils/generateToken.js';
import sendEmail from '../utils/sendEmail.js';
import { uploadBufferToCloudinary } from '../config/cloudinary.js';

export async function register(req, res) {
  const { name, email, password, inviteCode } = req.body;

  if (inviteCode !== process.env.ADMIN_INVITE_CODE) {
    return res.status(403).json({ message: 'Invalid admin invite code.' });
  }

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) return res.status(409).json({ message: 'An account with this email already exists.' });

  const user = await User.create({ name, email, password });
  const token = generateToken(user._id, true);
  setTokenCookie(res, token, true);

  res.status(201).json({
    token,
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  });
}

export async function login(req, res) {
  const { email, password, rememberMe } = req.body;

  const user = await User.findOne({ email: email?.toLowerCase() }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  const token = generateToken(user._id, rememberMe);
  setTokenCookie(res, token, rememberMe);

  res.json({
    token,
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  });
}

export async function logout(req, res) {
  res.clearCookie('token');
  res.json({ message: 'Logged out.' });
}//dumy proflile frame

export async function getMe(req, res) {
  res.json({
    user: { id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role, avatar: req.user.avatar},
  });

}

export async function updateMe(req, res) {
  const { name, email } = req.body;
  const user = await User.findById(req.user._id);
  if (name) user.name = name;
  if (email) user.email = email;
  await user.save();
  res.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar } });
}

export async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id).select('+password');

  if (!(await user.comparePassword(currentPassword))) {
    return res.status(401).json({ message: 'Current password is incorrect.' });
  }
  user.password = newPassword;
  await user.save();
  res.json({ message: 'Password updated.' });
}

export async function uploadAvatar(req, res) {
  if (!req.file) return res.status(400).json({ message: 'An image file is required.' });

  const result = await uploadBufferToCloudinary(req.file.buffer, 'avatar', 'image');
  const user = await User.findById(req.user._id);
  user.avatar = result.secure_url;
  await user.save();

  res.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar } });
}

export async function getPublicProfile(req, res) {
  const user = await User.findOne({role: 'admin' }).sort({ createdAt: 1});
  res.json({ name: user?.name || '', avatar: user?.avatar || ''});
}
export async function forgotPassword(req, res) {
  const { email } = req.body;
  const user = await User.findOne({ email: email?.toLowerCase() });

  // Always return success to avoid leasing which emails have accounts.
  if (!user) return res.json({ message: 'If that account exists, a reset email has been sent.' });

  const rawToken = crypto.randomBytes(32).toString('hex');
  user.resetPasswordToken = crypto.createHash('sha256').update(rawToken).digest('hex');
  user.resetPasswordExpires = Date.now() + 30 * 60 * 1000; // 30 minutes
  await user.save();

  const resetUrl = `${process.env.CLIENT_URL}/reset-password/${rawToken}`;
  await sendEmail({
    to: user.email,
    subject: 'Reset your portfolio admin password',
    html: `<p>Click the link below to reset your password. This link expires in 30 minutes.</p><p><a href="${resetUrl}">${resetUrl}</a></p>`,
  });

  res.json({ message: 'If that account exists, a reset email has been sent.' });
}

export async function resetPassword(req, res) {
  const { token, password } = req.body;
  const hashed = crypto.createHash('sha256').update(token).digest('hex');

  const user = await User.findOne({
    resetPasswordToken: hashed,
    resetPasswordExpires: { $gt: Date.now() },
  });
  if (!user) return res.status(400).json({ message: 'Reset link is invalid or has expired.' });

  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  res.json({ message: 'Password has been reset. You can now log in.' });
}
