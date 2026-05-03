import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Attach token to every request if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sutzaku_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ---- Auth ----
export const register = async (username, email, password) => {
  const { data } = await api.post('/auth/register', { username, email, password });
  return data;
};

export const login = async (email, password) => {
  const { data } = await api.post('/auth/login', { email, password });
  return data;
};

export const getUser = async () => {
  const { data } = await api.get('/auth/me');
  return data;
};

// ---- Favorites ----
export const getFavorites = async () => {
  const { data } = await api.get('/favorites');
  return data;
};

export const addFavorite = async (movieId) => {
  const { data } = await api.post('/favorites', { movieId });
  return data;
};

export const removeFavorite = async (movieId) => {
  const { data } = await api.delete(`/favorites/${movieId}`);
  return data;
};

export default api;
