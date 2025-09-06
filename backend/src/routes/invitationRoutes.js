const express = require('express');
const router = express.Router();
const { inviteCollaborator, getUserInvitations, respondInvitation } = require('../controllers/invitationController');
const auth = require('../middlewares/auth');

// Invitar colaborador
router.post('/boards/:boardId/invite', auth, inviteCollaborator);

// Ver invitaciones del usuario
router.get('/invitations', auth, getUserInvitations);

// Responder invitación
router.post('/invitations/:id/respond', auth, respondInvitation);

module.exports = router;
