const API_URL = import.meta.env.VITE_API_URL;

function authHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` })
  };
}

// Obtener listas de un board
export async function getListsByBoard(boardId) {
  const res = await fetch(`${API_URL}/lists/${boardId}`, {
    method: 'GET',
    headers: authHeaders()
  });

  if (!res.ok) {
    throw new Error('Error al obtener listas');
  }

  return res.json();
}

// Crear una nueva lista
export async function createList(data) {
  const res = await fetch(`${API_URL}/lists`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    throw new Error('Error al crear lista');
  }

  return res.json();
}

export async function updateList(id, data) {
  const res = await fetch(`${API_URL}/lists/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    throw new Error('Error al actualizar la lista');
  }

  return res.json();
}

export async function deleteList(id) {
  const res = await fetch(`${API_URL}/lists/${id}`, {
    method: 'DELETE',
    headers: authHeaders()
  });

  if (!res.ok) {
    throw new Error('Error al borrar lista');
  }

  return res.json();
}