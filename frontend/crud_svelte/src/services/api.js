const API = 'http://localhost:3000/usuarios';

export const getUsuarios = async () => {
  const res = await fetch(API);
  return await res.json();
};

export const createUsuario = async (data) => {
  await fetch(API, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  });
};

export const updateUsuario = async (id, data) => {
  await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  });
};

export const deleteUsuario = async (id) => {
  await fetch(`${API}/${id}`, { method: 'DELETE' });
};