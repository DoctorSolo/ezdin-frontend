export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? (import.meta.env.PROD ? '' : 'http://localhost:5000')).replace(/\/+$/, '');
export class ApiError extends Error {
  constructor(message, status) { super(message); this.name = 'ApiError'; this.status = status; }
}
async function request(path, { method = 'GET', body, signal } = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method, credentials: 'include', cache: 'no-store', signal,
      headers: { Accept: 'application/json', ...(body === undefined ? {} : { 'Content-Type': 'application/json' }) },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ApiError('Não foi possível conectar ao servidor. Verifique a conexão e tente novamente.', 0);
  }
  const text = await response.text();
  let data;
  try { data = text ? JSON.parse(text) : null; } catch { data = null; }
  if (!response.ok) {
    const messages = data?.errors ? Object.values(data.errors).flat().join(' ') : '';
    throw new ApiError(messages || data?.message || (response.status === 403 ? 'Acesso negado ou origem não autorizada.' : `Falha na requisição (HTTP ${response.status}).`), response.status);
  }
  if (data === null && response.status !== 204) throw new ApiError('Resposta inesperada da API. Confira o proxy e a URL do backend.', response.status);
  return data;
}
const api = {
  makeRequest: request,
  registerUser: body => request('/api/auth/register', { method: 'POST', body }),
  loginUser: body => request('/api/auth/login', { method: 'POST', body }),
  logoutUser: () => request('/api/auth/logout', { method: 'POST' }),
  getUserStatus: signal => request('/api/auth/status', { signal }),
  updateProfile: body => request('/api/auth/profile', { method: 'PUT', body }),
  getLessons: signal => request('/api/lessons/', { signal }),
  getLessonById: (id, signal) => request(`/api/lessons/${encodeURIComponent(id)}`, { signal }),
  completeLesson: (id, answer) => request(`/api/lessons/${encodeURIComponent(id)}/complete`, { method: 'POST', body: { answer } }),
  getUserProgress: signal => request('/api/lessons/current_user_progress', { signal }),
  createLesson: body => request('/api/lessons/', { method: 'POST', body }),
  getUsers: signal => request('/api/auth/admin/users', { signal }),
  promoteUser: id => request(`/api/auth/admin/users/${encodeURIComponent(id)}/promote`, { method: 'PUT' }),
  demoteUser: id => request(`/api/auth/admin/users/${encodeURIComponent(id)}/demote`, { method: 'PUT' }),
  deleteUser: id => request(`/api/auth/admin/users/${encodeURIComponent(id)}`, { method: 'DELETE' }),
};
export default api;
