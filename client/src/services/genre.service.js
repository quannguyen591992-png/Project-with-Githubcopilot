import api from './api';

const GenreService = {
  /**
   * Lấy danh sách thể loại
   * @param {Object} params - Tham số lọc và phân trang
   * @returns {Promise} - Promise với kết quả trả về
   */
  getGenres: (params = {}) => {
    return api.get('/genres', { params });
  },

  /**
   * Lấy thông tin chi tiết của một thể loại
   * @param {number} id - ID của thể loại
   * @returns {Promise} - Promise với kết quả trả về
   */
  getGenreById: (id) => {
    return api.get(`/genres/${id}`);
  },

  /**
   * Tạo thể loại mới (Admin)
   * @param {Object} genreData - Dữ liệu thể loại mới
   * @returns {Promise} - Promise với kết quả trả về
   */
  createGenre: (genreData) => {
    return api.post('/genres', genreData);
  },

  /**
   * Cập nhật thông tin thể loại (Admin)
   * @param {number} id - ID của thể loại
   * @param {Object} genreData - Dữ liệu thể loại cập nhật
   * @returns {Promise} - Promise với kết quả trả về
   */
  updateGenre: (id, genreData) => {
    return api.put(`/genres/${id}`, genreData);
  },

  /**
   * Xóa thể loại (Admin)
   * @param {number} id - ID của thể loại
   * @returns {Promise} - Promise với kết quả trả về
   */
  deleteGenre: (id) => {
    return api.delete(`/genres/${id}`);
  },
};

export default GenreService;
