const express = require('express');
const router = express.Router();
const { inviteCollaborator, getInvitations, respondInvitation } = require('../controllers/invitationController');
const auth = require('../middlewares/auth');

// Invitar colaborador
router.post('/boards/:boardId/invite', auth, inviteCollaborator);

// Ver invitaciones del usuario
router.get('/invitations', auth, getInvitations);

router.post('/invitations/:id', auth, respondInvitation);

module.exports = router;
