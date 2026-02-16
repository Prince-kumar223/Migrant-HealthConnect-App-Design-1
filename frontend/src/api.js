import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/**
 * Register a user (worker) with the backend.
 * Backend expects: name, mobile, password (optional: aadhaar, language).
 */
export async function registerUser(name, mobile, password) {
  const { data } = await axios.post(`${API_BASE}/api/auth/register`, {
    name,
    mobile,
    password,
  });
  return data;
}

/**
 * Login with mobile and password. Returns { token, user }.
 */
export async function loginUser(mobile, password) {
  const { data } = await axios.post(`${API_BASE}/api/auth/login`, {
    mobile,
    password,
  });
  return data;
}
