const asyncHandler = require('express-async-handler');
const User = require('../models/User');

// @desc  Register the very first admin account (bootstrap only).
//        Once at least one user exists, this route refuses and directs
//        the caller to ask an existing admin to create their account instead.
// @route POST /api/auth/register
// @access Public (bootstrap-only)
const registerFirstAdmin = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Name, email and password are required');
  }
  if (password.length < 8) {
    res.status(400);
    throw new Error('Password must be at least 8 characters');
  }

  const existingUserCount = await User.countDocuments();
  if (existingUserCount > 0) {
    res.status(403);
    throw new Error('Registration is closed. Ask an existing admin to create your account from the dashboard.');
  }

  const user = await User.create({ name, email, password, role: 'admin' });

  res.status(201).json({
    success: true,
    message: 'Admin account created. You can now sign in.',
    data: { id: user._id, name: user.name, email: user.email, role: user.role },
  });
});

// @desc  Get all team members
// @route GET /api/users
// @access Private/Admin
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().sort('-createdAt');
  res.json({ success: true, data: users });
});

// @desc  Admin creates an additional team member (admin or editor)
// @route POST /api/users
// @access Private/Admin
const createUser = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Name, email and password are required');
  }

  const user = await User.create({
    name,
    email,
    password,
    role: role === 'admin' ? 'admin' : 'editor',
  });

  res.status(201).json({
    success: true,
    data: { id: user._id, name: user.name, email: user.email, role: user.role, active: user.active },
  });
});

// @desc  Update a team member's role or active status
// @route PUT /api/users/:id
// @access Private/Admin
const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  if (String(user._id) === String(req.user._id) && req.body.active === false) {
    res.status(400);
    throw new Error('You cannot deactivate your own account');
  }

  if (req.body.role) user.role = req.body.role;
  if (typeof req.body.active === 'boolean') user.active = req.body.active;
  await user.save();

  res.json({ success: true, data: { id: user._id, name: user.name, email: user.email, role: user.role, active: user.active } });
});

// @desc  Delete a team member
// @route DELETE /api/users/:id
// @access Private/Admin
const deleteUser = asyncHandler(async (req, res) => {
  if (String(req.params.id) === String(req.user._id)) {
    res.status(400);
    throw new Error('You cannot delete your own account');
  }
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  await user.deleteOne();
  res.json({ success: true, message: 'User removed successfully' });
});

module.exports = { registerFirstAdmin, getUsers, createUser, updateUser, deleteUser };
