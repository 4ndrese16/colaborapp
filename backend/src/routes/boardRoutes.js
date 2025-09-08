const express = require('express');
const { createBoard, getUserBoards, deleteBoard, getBoardById } = require('../controllers/boardController');
const { getCollaborators, removeCollaborator } = require('../controllers/invitationController');
const auth = require('../middlewares/auth');

const router = express.Router();

router.post('/', auth, createBoard);
router.get('/', auth, getUserBoards); // ahora no usa params
router.delete('/:id', auth, deleteBoard);
router.get('/:id', auth, getBoardById); // Obtener un board específico por ID
router.get('/:boardId/collaborators', auth, getCollaborators); // Obtener colaboradores de un board
router.delete('/:boardId/collaborators/:userId', auth, removeCollaborator); // Eliminar colaborador de un board

module.exports = router;
