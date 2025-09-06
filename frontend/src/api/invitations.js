const API_URL = import.meta.env.VITE_API_URL;

// Enviar invitación a un colaborador
export async function inviteCollaborator(boardId, email) {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/boards/${boardId}/invite`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ email })
  });

  if (!res.ok) {
    throw new Error('Error al enviar invitación');
  }

  return res.json();
}

// Obtener invitaciones del usuario autenticado
export async function getInvitations() {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/invitations`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  if (!res.ok) {
    throw new Error('Error al obtener invitaciones');
  }

  return res.json();
}

// Aceptar invitación
export async function acceptInvitation(invitationId) {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/invitations/${invitationId}/accept`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  if (!res.ok) {
    throw new Error('Error al aceptar invitación');
  }

  return res.json();
}

// Rechazar invitación
export async function rejectInvitation(invitationId) {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/invitations/${invitationId}/reject`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  if (!res.ok) {
    throw new Error('Error al rechazar invitación');
  }

  return res.json();
}
