import api from './api';

const ScheduleService = {
  /**
   * Lấy danh sách lịch chiếu
   * @param {Object} params - Tham số lọc và phân trang
   * @returns {Promise} - Promise với kết quả trả về
   */
  getSchedules: (params = {}) => {
    return api.get('/schedules', { params });
  },

  /**
   * Lấy thông tin chi tiết của một lịch chiếu
   * @param {number} id - ID của lịch chiếu
   * @returns {Promise} - Promise với kết quả trả về
   */
  getScheduleById: (id) => {
    return api.get(`/schedules/${id}`);
  },

  /**
   * Lấy danh sách lịch chiếu của một phim
   * @param {number} movieId - ID của phim
   * @param {Object} params - Tham số lọc và phân trang
   * @returns {Promise} - Promise với kết quả trả về
   */
  getMovieSchedules: (movieId, params = {}) => {
    return api.get(`/movies/${movieId}/schedules`, { params });
  },

  /**
   * Tạo lịch chiếu mới (Admin)
   * @param {Object} scheduleData - Dữ liệu lịch chiếu mới
   * @returns {Promise} - Promise với kết quả trả về
   */
  createSchedule: (scheduleData) => {
    return api.post('/schedules', scheduleData);
  },

  /**
   * Cập nhật thông tin lịch chiếu (Admin)
   * @param {number} id - ID của lịch chiếu
   * @param {Object} scheduleData - Dữ liệu lịch chiếu cập nhật
   * @returns {Promise} - Promise với kết quả trả về
   */
  updateSchedule: (id, scheduleData) => {
    return api.put(`/schedules/${id}`, scheduleData);
  },

  /**
   * Xóa lịch chiếu (Admin)
   * @param {number} id - ID của lịch chiếu
   * @returns {Promise} - Promise với kết quả trả về
   */
  deleteSchedule: (id) => {
    return api.delete(`/schedules/${id}`);
  },
};

export default ScheduleService;
