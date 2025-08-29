const API_URL = import.meta.env.VITE_API_URL;

// Crear una nueva tarea
export async function createTask(taskData) {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/tasks`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(taskData)
  });

  if (!res.ok) {
    throw new Error('Error al crear tarea');
  }

  return res.json();
}

// Obtener todas las tareas de una lista específica
export async function getTasksByList(listId) {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/tasks/lists/${listId}`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  if (!res.ok) {
    throw new Error('Error al obtener tareas');
  }

  return res.json();
}

// Actualizar una tarea
export async function updateTask(taskId, updatedData) {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/tasks/${taskId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(updatedData)
  });

  if (!res.ok) {
    throw new Error('Error al actualizar tarea');
  }

  return res.json();
}   

// Eliminar una tarea
export async function deleteTask(taskId) {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/tasks/${taskId}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  if (!res.ok) {
    throw new Error('Error al eliminar tarea');
  }

  return res.json();
}

// Mover una tarea a otra lista o cambiar su posición
export async function moveTask(taskId, data) {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/tasks/${taskId}/move`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    throw new Error('Error al mover tarea');
  }

  return res.json();
}