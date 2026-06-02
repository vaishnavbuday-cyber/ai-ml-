/**
 * API service layer — all backend calls go through here.
 */
import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('automl_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── Auth ─────────────────────────────────────────────────────

export const signup = (data) => api.post('/auth/signup', data);
export const login = (data) => api.post('/auth/login', data);
export const getMe = () => api.get('/auth/me');

// ── Dataset ──────────────────────────────────────────────────

export const uploadDataset = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const analyzeDataset = (filename) =>
  api.post('/analyze', { filename });

// ── Training ─────────────────────────────────────────────────

export const trainModels = (data) => api.post('/train', data);

// ── History ──────────────────────────────────────────────────

export const getExperiments = () => api.get('/experiments');
export const getExperimentDetail = (id) => api.get(`/experiments/${id}`);

// ── Health ───────────────────────────────────────────────────

export const healthCheck = () => api.get('/health');

export default api;
