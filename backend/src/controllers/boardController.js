const Board = require('../models/Board');

const createBoard = async (req, res) => {
  const { title, description, userId } = req.body;

  try {
    const board = await Board.create({ title, description, userId });
    res.status(201).json(board);
  } catch (err) {
    res.status(500).json({ message: 'Error al crear tablero', error: err.message });
  }
};

const getBoardsByUser = async (req, res) => {
  const { userId } = req.params;

  try {
    const boards = await Board.findAll({ where: { userId } });
    res.json(boards);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener tableros', error: err.message });
  }
};

module.exports = { createBoard, getBoardsByUser };
