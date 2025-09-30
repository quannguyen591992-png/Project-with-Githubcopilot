import api from './api';

const ReviewService = {
  /**
   * Lấy danh sách đánh giá của một phim
   * @param {number} movieId - ID của phim
   * @param {Object} params - Tham số lọc và phân trang
   * @returns {Promise} - Promise với kết quả trả về
   */
  getMovieReviews: (movieId, params = {}) => {
    return api.get(`/movies/${movieId}/reviews`, { params });
  },

  /**
   * Thêm đánh giá mới cho phim
   * @param {number} movieId - ID của phim
   * @param {Object} reviewData - Dữ liệu đánh giá mới
   * @returns {Promise} - Promise với kết quả trả về
   */
  addReview: (movieId, reviewData) => {
    return api.post(`/movies/${movieId}/reviews`, reviewData);
  },

  /**
   * Cập nhật đánh giá
   * @param {number} reviewId - ID của đánh giá
   * @param {Object} reviewData - Dữ liệu đánh giá cập nhật
   * @returns {Promise} - Promise với kết quả trả về
   */
  updateReview: (reviewId, reviewData) => {
    return api.put(`/reviews/${reviewId}`, reviewData);
  },

  /**
   * Xóa đánh giá
   * @param {number} reviewId - ID của đánh giá
   * @returns {Promise} - Promise với kết quả trả về
   */
  deleteReview: (reviewId) => {
    return api.delete(`/reviews/${reviewId}`);
  },

  /**
   * Lấy tất cả đánh giá (Admin)
   * @param {Object} params - Tham số lọc và phân trang
   * @returns {Promise} - Promise với kết quả trả về
   */
  getAllReviews: (params = {}) => {
    return api.get('/reviews', { params });
  },

  /**
   * Cập nhật trạng thái đánh giá (Admin)
   * @param {number} reviewId - ID của đánh giá
   * @param {string} status - Trạng thái mới (APPROVED, PENDING, REJECTED)
   * @returns {Promise} - Promise với kết quả trả về
   */
  updateReviewStatus: (reviewId, status) => {
    return api.patch(`/reviews/${reviewId}/status`, { status });
  },
};

export default ReviewService;
