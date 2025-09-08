const API_URL = import.meta.env.VITE_API_URL;

function authHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` })
  };
}

// Enviar invitación a un colaborador
export async function inviteCollaborator(boardId, email) {
  const res = await fetch(`${API_URL}/boards/${boardId}/invite`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ email })
  });

  if (!res.ok) {
    throw new Error('Error al enviar invitación');
  }

  return res.json();
}

// Obtener invitaciones del usuario autenticado
export async function getInvitations() {
  const res = await fetch(`${API_URL}/invitations`, {
    method: 'GET',
    headers: authHeaders()
  });

  if (!res.ok) {
    throw new Error('Error al obtener invitaciones');
  }

  return res.json();
}


export async function respondInvitation(id, status) {
  const res = await fetch(`${API_URL}/invitations/${id}`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ status })
  });
  if (!res.ok) {
    throw new Error(`Error al ${status} invitación`);
  }
  return res.json();
}

// Alias convenientes
export function acceptInvitation(id) {
  return respondInvitation(id, 'accepted');
}

export function rejectInvitation(id) {
  return respondInvitation(id, 'rejected');
}

export async function getCollaborators(boardId) {
  const res = await fetch(`${API_URL}/boards/${boardId}/collaborators`, {
    headers: authHeaders()
  });
  if (!res.ok) throw new Error('Error al obtener colaboradores');
  return res.json();
}

export async function removeCollaborator(boardId, userId) {
  const res = await fetch(`${API_URL}/boards/${boardId}/collaborators/${userId}`, {
    method: 'DELETE',
    headers: authHeaders()
  });
  if (!res.ok) throw new Error('Error al eliminar colaborador');
  return res.json();
}