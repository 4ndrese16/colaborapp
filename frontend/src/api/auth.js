const API_URL = import.meta.env.VITE_API_URL;

export async function registerUser(userData) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData)
  });
  return res.json();
}

export async function loginUser(credentials) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials)
  });

  const data = res.json();

  if (!res.ok) throw new Error('Login inválido');
  else if (res.ok) {
    localStorage.setItem('token', data.token); // guardar primero
    return data;
  }
}