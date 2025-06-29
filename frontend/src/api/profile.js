const API_URL = import.meta.env.VITE_API_URL;

export async function getUserProfile() {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/user/profile`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  if (!res.ok) {
    throw new Error('No se pudo obtener el perfil del usuario');
  }

  return res.json();
}