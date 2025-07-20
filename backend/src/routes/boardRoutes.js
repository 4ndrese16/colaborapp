const express = require('express');
const { createBoard, getBoardsByUser, deleteBoard, getBoardById } = require('../controllers/boardController');
const auth = require('../middlewares/auth');

const router = express.Router();

router.post('/', auth, createBoard);
router.get('/', auth, getBoardsByUser); // ahora no usa params
router.delete('/:id', auth, deleteBoard);
router.get('/:id', auth, getBoardById); // Obtener un board específico por ID

module.exports = router;
