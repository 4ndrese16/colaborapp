const { User, Board, Invitation } = require('../models');

// Invitar colaborador
const inviteCollaborator = async (req, res) => {
  try {
    const { email } = req.body;
    const boardId = req.params.boardId;
    const inviterId = req.user.id;

    const inviter = await User.findByPk(inviterId);
    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    // 🚫 Validar que no se invite a sí mismo
    if (user.id === inviter.id) {
      return res.status(400).json({ message: 'No puedes invitarte a ti mismo' });
    }

    const board = await Board.findByPk(boardId);
    if (!board || board.ownerId !== inviterId) {
      return res.status(403).json({ message: 'No autorizado' });
    }

    const existing = await Invitation.findOne({
      where: { boardId, inviteeId: user.id, status: 'pending' }
    });

    if (existing) {
      return res.status(400).json({ message: 'Ya existe una invitación pendiente' });
    }

    const invitation = await Invitation.create({
      boardId,
      inviterId,
      inviteeId: user.id
    });

    return res.json({ message: 'Invitación enviada', invitation });
  } catch (err) {
    return res.status(500).json({ message: 'Error al invitar', error: err.message });
  }
};


// Listar invitaciones del usuario
const getUserInvitations = async (req, res) => {
  try {
    const invitations = await Invitation.findAll({
      where: { inviteeId: req.user.id, status: 'pending' },
      include: [{ model: Board }]
    });

    res.json(invitations);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener invitaciones', error: err.message });
  }
};

// Responder invitación
const respondInvitation = async (req, res) => {
  try {
    const { status } = req.body; // 'accepted' o 'rejected'
    const invitation = await Invitation.findByPk(req.params.id);

    if (!invitation || invitation.inviteeId !== req.user.id) {
      return res.status(404).json({ message: 'Invitación no encontrada' });
    }

    invitation.status = status;
    await invitation.save();

    res.json({ message: `Invitación ${status}`, invitation });
  } catch (err) {
    res.status(500).json({ message: 'Error al responder invitación', error: err.message });
  }
};

module.exports = { inviteCollaborator, getUserInvitations, respondInvitation };