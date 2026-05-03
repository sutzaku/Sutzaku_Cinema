import axios from 'axios';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p';
const READ_ACCESS_TOKEN = import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN;

const tmdb = axios.create({
  baseURL: TMDB_BASE_URL,
  headers: {
    Authorization: `Bearer ${READ_ACCESS_TOKEN}`,
    'Content-Type': 'application/json;charset=utf-8',
  },
});

// ---- Image Helpers ----
export const getImageUrl = (path, size = 'w500') => {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
};

export const getBackdropUrl = (path, size = 'original') => {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
};

// ---- Movie Lists ----
export const getPopular = async (page = 1) => {
  const { data } = await tmdb.get('/movie/popular', { params: { page } });
  return data;
};

export const getTrending = async (timeWindow = 'week') => {
  const { data } = await tmdb.get(`/trending/movie/${timeWindow}`);
  return data;
};

export const getTopRated = async (page = 1) => {
  const { data } = await tmdb.get('/movie/top_rated', { params: { page } });
  return data;
};

export const getNowPlaying = async (page = 1) => {
  const { data } = await tmdb.get('/movie/now_playing', { params: { page } });
  return data;
};

export const getUpcoming = async (page = 1) => {
  const { data } = await tmdb.get('/movie/upcoming', { params: { page } });
  return data;
};

// ---- Search ----
export const searchMovies = async (query, page = 1) => {
  const { data } = await tmdb.get('/search/movie', { params: { query, page } });
  return data;
};

// ---- Movie Details ----
export const getMovieDetails = async (id) => {
  const { data } = await tmdb.get(`/movie/${id}`);
  return data;
};

export const getMovieCredits = async (id) => {
  const { data } = await tmdb.get(`/movie/${id}/credits`);
  return data;
};

export const getMovieVideos = async (id) => {
  const { data } = await tmdb.get(`/movie/${id}/videos`);
  return data;
};

export const getSimilarMovies = async (id) => {
  const { data } = await tmdb.get(`/movie/${id}/similar`);
  return data;
};

// ---- Genre List ----
export const getGenres = async () => {
  const { data } = await tmdb.get('/genre/movie/list');
  return data.genres;
};

export default tmdb;
