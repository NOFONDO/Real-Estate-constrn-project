const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// @desc  Register a new admin/editor user.
//        If no users exist yet, this is an open "bootstrap" registration that
//        creates the very first admin account. Once at least one user exists,
//        registering a new account requires an authenticated admin (see
//        authRoutes.js), so the dashboard can never be self-service signed-up
//        into by the public.
// @route POST /api/auth/register
// @access Public only when no users exist yet; otherwise Private/Admin
const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Name, email and password are required');
  }

  if (password.length < 8) {
    res.status(400);
    throw new Error('Password must be at least 8 characters long');
  }

  const userCount = await User.countDocuments();
  const isBootstrap = userCount === 0;

  // Once the first account exists, only an authenticated admin may create more.
  if (!isBootstrap && (!req.user || req.user.role !== 'admin')) {
    res.status(403);
    throw new Error('Only an existing admin can create new accounts');
  }

  const existing = await User.findOne({ email });
  if (existing) {
    res.status(400);
    throw new Error('An account with this email already exists');
  }

  const user = await User.create({
    name,
    email,
    password,
    role: isBootstrap ? 'admin' : req.body.role === 'admin' ? 'admin' : 'editor',
  });

  // Bootstrap registration logs the new admin straight in
  if (isBootstrap) {
    generateToken(res, user._id);
  }

  res.status(201).json({
    success: true,
    data: { id: user._id, name: user.name, email: user.email, role: user.role },
  });
});

// @desc  Login admin/editor user
// @route POST /api/auth/login
// @access Public
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error('Please provide email and password');
  }

  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  if (!user.active) {
    res.status(403);
    throw new Error('This account has been deactivated');
  }

  generateToken(res, user._id);

  res.json({
    success: true,
    data: { id: user._id, name: user.name, email: user.email, role: user.role },
  });
});

// @desc  Logout - clears auth cookie
// @route POST /api/auth/logout
// @access Private
const logout = asyncHandler(async (req, res) => {
  res.cookie('token', '', { httpOnly: true, expires: new Date(0) });
  res.json({ success: true, message: 'Logged out successfully' });
});

// @desc  Get current logged-in user
// @route GET /api/auth/me
// @access Private
const getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, data: req.user });
});

// @desc  Update password
// @route PUT /api/auth/password
// @access Private
const updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id).select('+password');

  if (!(await user.matchPassword(currentPassword))) {
    res.status(401);
    throw new Error('Current password is incorrect');
  }

  user.password = newPassword;
  await user.save();

  res.json({ success: true, message: 'Password updated successfully' });
});

module.exports = { register, login, logout, getMe, updatePassword };
