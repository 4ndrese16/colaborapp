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

const updateList = async (req, res) => {
  const { id } = req.params;
  const { title, position } = req.body;

  try {
    const list = await List.findByPk(id);
    if (!list) return res.status(404).json({ message: 'Lista no encontrada' });

    if (title !== undefined) list.title = title;
    if (position !== undefined) list.position = position;

    await list.save();
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: 'Error al actualizar lista', error: err.message });
  }
};

const deleteList = async (req, res) => {
  const { id } = req.params;

  try {
    const list = await List.findByPk(id);
    if (!list) {
      return res.status(404).json({ message: 'Lista no encontrada' });
    }

    await list.destroy();
    res.json({ message: 'Lista eliminada correctamente' });
  } catch (err) {
    res.status(500).json({ message: 'Error al borrar lista', error: err.message });
  }
};

module.exports = { createList, getListsByBoard, updateList, deleteList };
