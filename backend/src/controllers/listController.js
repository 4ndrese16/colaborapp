const List = require('../models/List');

const createList = async (req, res) => {
  const { title, position, boardId } = req.body;

  try {
    const list = await List.create({ title, position, boardId });
    res.status(201).json(list);
  } catch (err) {
    res.status(500).json({ message: 'Error al crear lista', error: err.message });
  }
};

const getListsByBoard = async (req, res) => {
  const { boardId } = req.params;

  try {
    const lists = await List.findAll({
      where: { boardId },
      order: [['position', 'ASC']]
    });
    res.json(lists);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener listas', error: err.message });
  }
};

module.exports = { createList, getListsByBoard };
