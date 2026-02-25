import axios from 'axios';

const rawBase = import.meta.env.VITE_API_URL || '';
const API_BASE = typeof rawBase === 'string' ? rawBase.replace(/\/+$/, '') : '';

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

const axiosConfig = {
  baseURL: API_BASE || undefined,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
};

const api = axios.create(axiosConfig);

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

/** Public API client: no auth token sent (safe for public endpoints). */
const publicApi = axios.create(axiosConfig);

export async function registerUser(name, mobile, password, options = {}) {
  const { data } = await publicApi.post('/api/auth/register', {
    name: (name || '').trim(),
    mobile: String(mobile || '').replace(/\s/g, ''),
    email: options.email,
    password,
    aadhaar: options.aadhaar,
    role: options.role || 'worker',
    language: options.language,
    gender: options.gender,
    dateOfBirth: options.dateOfBirth,
    bloodGroup: options.bloodGroup,
    currentState: options.currentState,
    currentDistrict: options.currentDistrict,
    homeState: options.homeState,
    homeDistrict: options.homeDistrict,
    workSector: options.workSector,
    emergencyContact: options.emergencyContact,
    healthId: options.healthId,
    photo: options.photo,
  });
  return data;
}

export async function loginUser(mobile, password) {
  const { data } = await publicApi.post('/api/auth/login', {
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

/** Fetch public worker profile by id (no auth). Uses public client so token is not sent. */
export async function getPublicWorker(id) {
  const safeId = encodeURIComponent(String(id).trim());
  const { data } = await publicApi.get(`/api/users/public/${safeId}`);
  return data;
}

/** Check API and database health (for monitoring / connection status). */
export async function getHealth() {
  const { data } = await publicApi.get('/api/health');
  return data;
}

export default api;
