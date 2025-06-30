const API_URL = import.meta.env.VITE_API_URL;

function authHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` })
  };
}

export async function fetchBoards() {
  const res = await fetch(`${API_URL}/boards`, {
    headers: authHeaders()
  });
  if (!res.ok) {
    throw new Error('Error al obtener boards');
  }

  return res.json();
}

export async function createBoard(boardData) {
  const res = await fetch(`${API_URL}/boards`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(boardData)
  });
  return res.json();
}