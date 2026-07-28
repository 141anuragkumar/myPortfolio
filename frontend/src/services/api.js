import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true, // send the httpOnly JWT cookie
  headers: { 'Content-Type': 'application/json' },
});

// Attach a bearer token too (belt-and-suspenders alongside the cookie),
// in case the consumer stores it after login.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Centralized 401 handling: bounce to login if the session has expired.
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && !err.config.url.includes('/auth/')) {
      localStorage.removeItem('token');
    }
    return Promise.reject(err);
  }
);

export default api;
export { API_BASE };
