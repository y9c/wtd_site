import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getNavigation = () => api.get('/api/navigation');
export const getHomePage = () => api.get('/api/home');
export const getFooter = () => api.get('/api/footer');
export const getAboutPage = () => api.get('/api/about');
export const getDirectionsPage = () => api.get('/api/directions');
export const getPlatformPage = () => api.get('/api/platform');
export const getCenterPage = () => api.get('/api/center');
export const getNewsPage = () => api.get('/api/news');
export const getRecruitPage = () => api.get('/api/recruit');

export default api;
