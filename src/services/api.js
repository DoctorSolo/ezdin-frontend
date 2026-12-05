export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? (import.meta.env.PROD ? '' : 'http://localhost:5000')).replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(message, status, code) { super(message); this.name = 'ApiError'; this.status = status; this.code = code; }
}

// O Render (plano gratuito) desliga o backend após ~15 min sem tráfego. Enquanto ele religa (~1 min),
// responde ao navegador com uma página HTML de "carregando" (status 2xx) em vez do JSON da API.
// Também tratamos 502/503/504 como "ainda acordando".
const WAKE_RETRY_DELAYS_MS = [2000, 4000, 6000, 8000, 10000, 10000, 10000, 10000, 10000, 10000];
const RETRYABLE_STATUS = new Set([502, 503, 504]);

// Ouvintes para a interface mostrar "servidor acordando…".
const wakeListeners = new Set();
export function onServerWaking(listener) { wakeListeners.add(listener); return () => wakeListeners.delete(listener); }
function emitWaking(isWaking) { wakeListeners.forEach(fn => { try { fn(isWaking); } catch { /* ignora */ } }); }

function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    const id = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => { clearTimeout(id); reject(new DOMException('Aborted', 'AbortError')); }, { once: true });
  });
}

async function requestOnce(path, { method, body, signal }) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method, credentials: 'include', cache: 'no-store', signal,
      headers: { Accept: 'application/json', ...(body === undefined ? {} : { 'Content-Type': 'application/json' }) },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ApiError('Não foi possível conectar ao servidor. Verifique a conexão e tente novamente.', 0, 'NETWORK');
  }
  const contentType = response.headers.get('content-type') || '';
  const text = await response.text();
  let data;
  try { data = text ? JSON.parse(text) : null; } catch { data = null; }

  if (!response.ok) {
    if (RETRYABLE_STATUS.has(response.status)) throw new ApiError('O servidor está iniciando. Aguarde alguns segundos e tente novamente.', response.status, 'WAKING');
    const messages = data?.errors ? Object.values(data.errors).flat().join(' ') : '';
    throw new ApiError(messages || data?.message || data?.title || (response.status === 403 ? 'Acesso negado ou origem não autorizada.' : `Falha na requisição (HTTP ${response.status}).`), response.status, 'HTTP');
  }
  if (data === null && response.status !== 204) {
    if (contentType.includes('text/html') || /^\s*</.test(text)) {
      throw new ApiError('O servidor está acordando (plano gratuito do Render). Isso leva até 1 minuto — tente novamente em instantes.', response.status, 'WAKING');
    }
    throw new ApiError(`Resposta inesperada da API (HTTP ${response.status}, ${contentType || 'sem content-type'}). Confira o proxy e a URL do backend.`, response.status, 'BAD_RESPONSE');
  }
  return data;
}

async function request(path, { method = 'GET', body, signal } = {}) {
  // Só repetimos automaticamente requisições seguras (GET); POST/PUT/DELETE não são repetidas
  // para não duplicar ações.
  const canRetry = method === 'GET';
  for (let attempt = 0; ; attempt++) {
    try {
      const data = await requestOnce(path, { method, body, signal });
      if (attempt > 0) emitWaking(false);
      return data;
    } catch (error) {
      const retry = canRetry && error instanceof ApiError && error.code === 'WAKING' && attempt < WAKE_RETRY_DELAYS_MS.length;
      if (!retry) { if (attempt > 0) emitWaking(false); throw error; }
      emitWaking(true);
      await wait(WAKE_RETRY_DELAYS_MS[attempt], signal);
    }
  }
}

const api = {
  makeRequest: request,
  registerUser: body => request('/api/auth/register', { method: 'POST', body }),
  loginUser: body => request('/api/auth/login', { method: 'POST', body }),
  logoutUser: () => request('/api/auth/logout', { method: 'POST' }),
  getUserStatus: signal => request('/api/auth/status', { signal }),
  updateProfile: body => request('/api/auth/profile', { method: 'PUT', body }),
  changePassword: body => request('/api/auth/password', { method: 'PUT', body }),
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
