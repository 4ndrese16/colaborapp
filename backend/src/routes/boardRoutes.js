const express = require('express');
const { createBoard, getBoardsByUser } = require('../controllers/boardController');
const auth = require('../middlewares/auth');

const router = express.Router();

router.post('/', auth, createBoard);
router.get('/user', auth, getBoardsByUser); // ahora no usa params

module.exports = router;
