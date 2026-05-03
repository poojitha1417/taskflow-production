const express = require('express');
const authController = require('../controllers/authController');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.post('/signup', authController.signup);
router.post('/login', authController.login);
router.get('/me', auth, authController.getMe);
router.patch('/update', auth, authController.updateProfile);
router.patch('/password', auth, authController.updatePassword);

module.exports = router;
