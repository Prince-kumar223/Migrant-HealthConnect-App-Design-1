import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

let authToken = null;
let onUnauthorized = null;

export function setAuthToken(token) {
  authToken = token;
}

export function getAuthToken() {
  return authToken;
}

export function clearAuthToken() {
  authToken = null;
}

export function setOnUnauthorized(callback) {
  onUnauthorized = callback;
}

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && authToken) {
      clearAuthToken();
      if (typeof onUnauthorized === 'function') {
        onUnauthorized();
      }
    }
    return Promise.reject(error);
  }
);

export async function registerUser(name, mobile, password, options = {}) {
  const { data } = await api.post('/api/auth/register', {
    name: (name || '').trim(),
    mobile: String(mobile || '').replace(/\s/g, ''),
    password,
    aadhaar: options.aadhaar,
    language: options.language,
  });
  return data;
}

export async function loginUser(mobile, password) {
  const { data } = await api.post('/api/auth/login', {
    mobile: String(mobile || '').replace(/\s/g, ''),
    password,
  });
  return data;
}

export async function getMe() {
  const { data } = await api.get('/api/users/me');
  return data;
}

export async function getHealthRecord(userId) {
  const { data } = await api.get(`/api/records/${userId}`);
  return data;
}

export async function saveHealthRecord(payload) {
  const { data } = await api.post('/api/records', payload);
  return data;
}

export default api;
