import api from './api';

const BookingService = {
  /**
   * Lấy danh sách đặt vé của người dùng hiện tại
   * @param {Object} params - Tham số lọc và phân trang
   * @returns {Promise} - Promise với kết quả trả về
   */
  getUserBookings: (params = {}) => {
    return api.get('/bookings/me', { params });
  },

  /**
   * Lấy thông tin chi tiết của một đặt vé
   * @param {number} id - ID của đặt vé
   * @returns {Promise} - Promise với kết quả trả về
   */
  getBookingById: (id) => {
    return api.get(`/bookings/${id}`);
  },

  /**
   * Tạo đặt vé mới
   * @param {Object} bookingData - Dữ liệu đặt vé mới
   * @returns {Promise} - Promise với kết quả trả về
   */
  createBooking: (bookingData) => {
    return api.post('/bookings', bookingData);
  },

  /**
   * Hủy đặt vé
   * @param {number} id - ID của đặt vé
   * @returns {Promise} - Promise với kết quả trả về
   */
  cancelBooking: (id) => {
    return api.post(`/bookings/${id}/cancel`);
  },

  /**
   * Lấy các ghế đã đặt cho một lịch chiếu
   * @param {number} scheduleId - ID của lịch chiếu
   * @returns {Promise} - Promise với kết quả trả về
   */
  getBookedSeats: (scheduleId) => {
    return api.get(`/schedules/${scheduleId}/seats`);
  },
};

export default BookingService;
