import api from './api';

// Banner services
export const getBanners = () => api.get('/banners');
export const getActiveBanners = () => api.get('/banners/active');
export const getBannerById = (id) => api.get(`/banners/${id}`);
export const createBanner = (data) => api.post('/banners', data);
export const updateBanner = (id, data) => api.put(`/banners/${id}`, data);
export const deleteBanner = (id) => api.delete(`/banners/${id}`);

// Cinema services
export const getCinemas = () => api.get('/cinemas');
export const getActiveCinemas = () => api.get('/cinemas/active');
export const getCinemaById = (id) => api.get(`/cinemas/${id}`);
export const createCinema = (data) => api.post('/cinemas', data);
export const updateCinema = (id, data) => api.put(`/cinemas/${id}`, data);
export const deleteCinema = (id) => api.delete(`/cinemas/${id}`);

// Screen services
export const getScreens = () => api.get('/screens');
export const getScreensByCinema = (cinemaId) => api.get(`/screens/cinema/${cinemaId}`);
export const getActiveScreensByCinema = (cinemaId) => api.get(`/screens/cinema/${cinemaId}/active`);
export const getScreenById = (id) => api.get(`/screens/${id}`);
export const createScreen = (data) => api.post('/screens', data);
export const updateScreen = (id, data) => api.put(`/screens/${id}`, data);
export const deleteScreen = (id) => api.delete(`/screens/${id}`);

// Showtime services
export const getShowtimes = () => api.get('/showtimes');
export const getUpcomingShowtimes = () => api.get('/showtimes/upcoming');
export const getShowtimesForMovie = (movieId) => api.get(`/showtimes/movie/${movieId}`);
export const getShowtimesForCinema = (cinemaId) => api.get(`/showtimes/cinema/${cinemaId}`);
export const getShowtimesForScreen = (screenId) => api.get(`/showtimes/screen/${screenId}`);
export const getShowtimeById = (id) => api.get(`/showtimes/${id}`);
export const createShowtime = (data) => api.post('/showtimes', data);
export const updateShowtime = (id, data) => api.put(`/showtimes/${id}`, data);
export const deleteShowtime = (id) => api.delete(`/showtimes/${id}`);
