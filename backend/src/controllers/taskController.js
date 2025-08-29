const { Task, List } = require('../models');

// Crear tarea
const createTask = async (req, res) => {
  const { title, description, listId, boardId } = req.body;
  try {
    let finalListId = listId;
    if (!finalListId) {
      const firstList = await List.findOne({ where: { boardId }, order: [['createdAt','ASC']] });
      if (!firstList) return res.status(400).json({ message: 'No hay listas disponibles' });
      finalListId = firstList.id;
    }

    const maxPos = await Task.max('position', { where: { listId: finalListId } });
    const task = await Task.create({
      title,
      description,
      listId: finalListId,
      position: Number.isFinite(maxPos) ? maxPos + 1 : 0
    });

    res.status(201).json(task);
  } catch (err) {
    console.error("❌ createTask:", err);
    res.status(500).json({ message: 'Error al crear tarea', error: err.message });
  }
};
// Obtener tareas por lista
const getTasksByList = async (req, res) => {
  const { listId } = req.params;

  try {
    const tasks = await Task.findAll({
      where: { listId },
      order: [['createdAt', 'ASC']]
    });

    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener tareas', error: err.message });
  }
};

// Actualizar tarea
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { listId, position } = req.body;

    const task = await Task.findByPk(id);
    if (!task) {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }

    // actualizar listId y posición
    task.listId = listId !== undefined ? listId : task.listId;
    task.position = position !== undefined ? position : task.position;

    await task.save();

    res.json(task);
  } catch (err) {
    console.error("❌ Error al actualizar tarea:", err);
    res.status(500).json({ error: "Error al actualizar tarea" });
  }
};

// Eliminar tarea
const deleteTask = async (req, res) => {
  const { id } = req.params;

  try {
    const task = await Task.findByPk(id);
    if (!task) return res.status(404).json({ message: 'Tarea no encontrada' });

    await task.destroy();
    res.json({ message: 'Tarea eliminada correctamente' });
  } catch (err) {
    res.status(500).json({ message: 'Error al eliminar tarea', error: err.message });
  }
};

async function resequence(listId) {
  const tasks = await Task.findAll({
    where: { listId },
    order: [['position','ASC'], ['createdAt','ASC']]
  });
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].position !== i) {
      tasks[i].position = i;
      await tasks[i].save();
    }
  }
}

const moveTask = async (req, res) => {
  const { id } = req.params;
  const { listId, position } = req.body;

  try {
    const task = await Task.findByPk(id);
    if (!task) return res.status(404).json({ message: "Tarea no encontrada" });

    const oldListId = task.listId;

    // mueve a la nueva lista y posición provisional
    task.listId = listId;
    task.position = Number.isFinite(position) ? position : task.position;
    await task.save();

    // reindexa destino y, si cambió, también el origen
    await resequence(listId);
    if (oldListId !== listId) await resequence(oldListId);

    res.json(task);
  } catch (err) {
    console.error("❌ moveTask:", err);
    res.status(500).json({ message: "Error al mover tarea", error: err.message });
  }
};



module.exports = {
  createTask,
  getTasksByList,
  updateTask,
  deleteTask,
  moveTask,
  resequence
};