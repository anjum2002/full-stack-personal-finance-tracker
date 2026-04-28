const API_BASE = import.meta.env.VITE_API_BASE || '/api';

function clearAuthStorage() {
  localStorage.removeItem('fintrack-token');
  localStorage.removeItem('fintrack-user');
}

async function request(path, options = {}) {
  const token = localStorage.getItem('fintrack-token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
  const response = await fetch(`${API_BASE}${path}`, { headers, ...options });
  const body = await response.json();
  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      clearAuthStorage();
    }
    throw new Error(body.error || 'API request failed');
  }
  return body;
}

export const authApi = {
  login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  signup: (payload) => request('/auth/signup', { method: 'POST', body: JSON.stringify(payload) })
};

export const transactionApi = {
  list: () => request('/transactions'),
  create: (payload) => request('/transactions', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id, payload) => request(`/transactions/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id) => request(`/transactions/${id}`, { method: 'DELETE' })
};

export const adminApi = {
  users: () => request('/admin/users'),
  metrics: () => request('/admin/metrics'),
  logs: () => request('/admin/logs')
};
