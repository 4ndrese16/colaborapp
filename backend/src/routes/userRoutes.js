const express = require('express');
const { getUserProfile } = require('../controllers/userController');
const auth = require('../middlewares/auth');

const router = express.Router();

router.get('/profile', auth, getUserProfile); // GET /api/user/profile

module.exports = router;