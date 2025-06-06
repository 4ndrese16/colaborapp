const express = require('express');
const { createBoard, getBoardsByUser } = require('../controllers/boardController');

const router = express.Router();

router.post('/', createBoard); // POST /api/boards
router.get('/:userId', getBoardsByUser); // GET /api/boards/:userId

module.exports = router;
