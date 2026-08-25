const express = require('express');
const { register, login, logout, getMe, updatePassword } = require('../controllers/authController');
const { protect, optionalAuth } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

// optionalAuth attaches req.user if the caller happens to be logged in already,
// which lets the controller decide: bootstrap (no users yet) = open,
// otherwise = admin-only. It never requires a token.
router.post('/register', authLimiter, optionalAuth, register);
router.post('/login', authLimiter, login);
router.post('/logout', protect, logout);
router.get('/me', protect, getMe);
router.put('/password', protect, updatePassword);

module.exports = router;
