import api from './api';

const MovieService = {
  /**
   * Lấy danh sách phim
   * @param {Object} params - Tham số lọc và phân trang
   * @returns {Promise} - Promise với kết quả trả về
   */
  getMovies: (params = {}) => {
    return api.get('/movies', { params });
  },

  /**
   * Lấy thông tin chi tiết của một phim
   * @param {number} id - ID của phim
   * @returns {Promise} - Promise với kết quả trả về
   */
  getMovieById: (id) => {
    return api.get(`/movies/${id}`);
  },

  /**
   * Lấy danh sách phim đang chiếu
   * @param {Object} params - Tham số lọc và phân trang
   * @returns {Promise} - Promise với kết quả trả về
   */
  getNowPlayingMovies: (params = {}) => {
    return api.get('/movies/now-playing', { params });
  },

  /**
   * Lấy danh sách phim sắp chiếu
   * @param {Object} params - Tham số lọc và phân trang
   * @returns {Promise} - Promise với kết quả trả về
   */
  getUpcomingMovies: (params = {}) => {
    return api.get('/movies/upcoming', { params });
  },

  /**
   * Tìm kiếm phim
   * @param {string} query - Từ khóa tìm kiếm
   * @param {Object} params - Tham số lọc và phân trang
   * @returns {Promise} - Promise với kết quả trả về
   */
  searchMovies: (query, params = {}) => {
    return api.get('/movies/search', { params: { query, ...params } });
  },

  /**
   * Tạo phim mới (Admin)
   * @param {Object} movieData - Dữ liệu phim mới
   * @returns {Promise} - Promise với kết quả trả về
   */
  createMovie: (movieData) => {
    return api.post('/movies', movieData);
  },

  /**
   * Cập nhật thông tin phim (Admin)
   * @param {number} id - ID của phim
   * @param {Object} movieData - Dữ liệu phim cập nhật
   * @returns {Promise} - Promise với kết quả trả về
   */
  updateMovie: (id, movieData) => {
    return api.put(`/movies/${id}`, movieData);
  },

  /**
   * Xóa phim (Admin)
   * @param {number} id - ID của phim
   * @returns {Promise} - Promise với kết quả trả về
   */
  deleteMovie: (id) => {
    return api.delete(`/movies/${id}`);
  },

  /**
   * Upload poster phim (Admin)
   * @param {number} id - ID của phim
   * @param {File} file - File hình ảnh
   * @returns {Promise} - Promise với kết quả trả về
   */
  uploadPoster: (id, file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post(`/movies/${id}/poster`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

export default MovieService;
