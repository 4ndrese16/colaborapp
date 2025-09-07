const { User, Board, Invitation, BoardMember } = require('../models');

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
        console.log("👉 Invitador ID:", inviterId);
        console.log("👉 Board encontrado:", board ? board.toJSON() : null);
        if (!board || board.userId !== inviterId) {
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
const getInvitations = async (req, res) => {
    try {
        const invitations = await Invitation.findAll({
            where: { inviteeId: req.user.id, status: 'pending' },
            include: [{
                model: Board,
                as: 'board',
                attributes: ['id', 'title'] // 👈 solo traemos id y title
            }]
        });

        res.json(invitations);
    } catch (err) {
        res.status(500).json({ message: 'Error al obtener invitaciones', error: err.message });
    }
};

// Responder invitación
const respondInvitation = async (req, res) => {
    try {
        const { status } = req.body;
        const invitation = await Invitation.findByPk(req.params.id);

        if (!invitation || invitation.inviteeId !== req.user.id) {
            return res.status(404).json({ message: 'Invitación no encontrada' });
        }

        invitation.status = status;
        await invitation.save();

        // 👇 Si acepta, lo añadimos como miembro
        if (status === 'accepted') {
            await BoardMember.findOrCreate({
                where: { boardId: invitation.boardId, userId: invitation.inviteeId },
                defaults: { role: 'member' }
            });
        }

        res.json({ message: `Invitación ${status}`, invitation });
    } catch (err) {
        res.status(500).json({ message: 'Error al responder invitación', error: err.message });
    }
};

module.exports = { inviteCollaborator, getInvitations, respondInvitation };