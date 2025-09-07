const { Board, List, User, Invitation, Task } = require('../models');

const createBoard = async (req, res) => {
  const { title, description, deadline } = req.body;
  const userId = req.user.id; // Asumiendo que el ID del usuario está en req.user tras la autenticación

  try {
    const board = await Board.create({ title, description, deadline, userId });
    res.status(201).json(board);
  } catch (err) {
    res.status(500).json({ message: 'Error al crear tablero', error: err.message });
  }
};

const getBoardsByUser = async (req, res) => {
  const userId = req.user.id; // Asumiendo que el ID del usuario está en req.user tras la autenticación

  try {
    const boards = await Board.findAll({ where: { userId } });
    res.json(boards);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener tableros', error: err.message });
  }
};

const deleteBoard = async (req, res) => {
  const { id } = req.params;

  try {
    const board = await Board.findOne({ where: { id, userId: req.user.id } });

    if (!board) {
      return res.status(404).json({ message: 'Board no encontrado o no pertenece al usuario' });
    }

    await board.destroy();
    res.json({ message: 'Board eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ message: 'Error al eliminar board', error: err.message });
  }
};

const getBoardById = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    // Buscar el board por ID (sin filtrar por usuario directamente)
    const board = await Board.findByPk(id, {
      include: {
        model: List,
        include: [Task] 
      }
    });

    if (!board) {
      return res.status(404).json({ message: 'Board no encontrado' });
    }

    // ✅ Si el usuario es dueño, tiene acceso
    if (board.userId === userId) {
      return res.json(board);
    }

    // ✅ Si no es dueño, verificar invitación aceptada
    const invitation = await Invitation.findOne({
      where: { boardId: id, inviteeId: userId, status: 'accepted' }
    });

    if (!invitation) {
      return res.status(403).json({ message: 'No tienes acceso a este board' });
    }

    // ✅ Invitación válida → acceso
    res.json(board);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener el board', error: err.message });
  }
};

const getUserBoards = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      include: [
        { model: Board, as: 'ownedBoards' },
        { model: Board, as: 'boards' } // 👈 boards donde es miembro
      ]
    });

    res.json({
      ownedBoards: user.ownedBoards,
      invitedBoards: user.boards
    });
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener boards', error: err.message });
  }
};

module.exports = { createBoard, getBoardsByUser, deleteBoard, getBoardById, getUserBoards };
