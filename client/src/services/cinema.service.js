import api from './api';

const CinemaService = {
  /**
   * Lấy danh sách rạp chiếu phim
   * @param {Object} params - Tham số lọc và phân trang
   * @returns {Promise} - Promise với kết quả trả về
   */
  getCinemas: (params = {}) => {
    return api.get('/cinemas', { params });
  },

  /**
   * Lấy thông tin chi tiết của một rạp
   * @param {number} id - ID của rạp
   * @returns {Promise} - Promise với kết quả trả về
   */
  getCinemaById: (id) => {
    return api.get(`/cinemas/${id}`);
  },

  /**
   * Lấy danh sách lịch chiếu của một rạp
   * @param {number} cinemaId - ID của rạp
   * @param {Object} params - Tham số lọc và phân trang
   * @returns {Promise} - Promise với kết quả trả về
   */
  getCinemaSchedules: (cinemaId, params = {}) => {
    return api.get(`/cinemas/${cinemaId}/schedules`, { params });
  },
};

export default CinemaService;
