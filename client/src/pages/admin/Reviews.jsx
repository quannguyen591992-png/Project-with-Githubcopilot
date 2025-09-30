import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('createdAt');
  const [sortDirection, setSortDirection] = useState('desc');
  const [selectedReview, setSelectedReview] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [filterMovie, setFilterMovie] = useState('');
  const [filterUser, setFilterUser] = useState('');
  
  // Mock data cho reviews
  useEffect(() => {
    setLoading(true);
    
    // Giả lập API call
    setTimeout(() => {
      const mockReviews = [
        {
          id: 1,
          movieId: 1,
          movieTitle: "Người Nhện: Du Hành Vũ Trụ",
          userId: 101,
          username: "Nguyễn Văn A",
          rating: 4.5,
          comment: "Phim rất hay, diễn viên diễn xuất tốt và cốt truyện lôi cuốn.",
          createdAt: "2025-07-28T10:30:00",
          updatedAt: "2025-07-28T10:30:00",
          status: "APPROVED"
        },
        {
          id: 2,
          movieId: 1,
          movieTitle: "Người Nhện: Du Hành Vũ Trụ",
          userId: 102,
          username: "Trần Thị B",
          rating: 5.0,
          comment: "Một trong những bộ phim tuyệt vời nhất tôi từng xem. Đặc biệt là phần âm thanh và hình ảnh.",
          createdAt: "2025-07-25T15:22:00",
          updatedAt: "2025-07-25T15:22:00",
          status: "APPROVED"
        },
        {
          id: 3,
          movieId: 2,
          movieTitle: "Vua Sư Tử",
          userId: 103,
          username: "Lê Văn C",
          rating: 3.5,
          comment: "Phim khá hay nhưng cốt truyện hơi lê thê ở một số đoạn. Tổng thể thì vẫn đáng xem.",
          createdAt: "2025-07-20T08:15:00",
          updatedAt: "2025-07-20T08:15:00",
          status: "APPROVED"
        },
        {
          id: 4,
          movieId: 3,
          movieTitle: "Fast X",
          userId: 104,
          username: "Phạm Thị D",
          rating: 2.0,
          comment: "Phim không đáp ứng được kỳ vọng. Kịch bản quá đơn giản và dễ đoán.",
          createdAt: "2025-07-18T20:45:00",
          updatedAt: "2025-07-18T20:45:00",
          status: "PENDING"
        },
        {
          id: 5,
          movieId: 4,
          movieTitle: "Đảo Hải Tặc: Phim Đỏ",
          userId: 105,
          username: "Hoàng Văn E",
          rating: 4.0,
          comment: "Phim rất phù hợp cho người hâm mộ One Piece. Hình ảnh và âm nhạc rất chất lượng.",
          createdAt: "2025-07-15T12:30:00",
          updatedAt: "2025-07-15T12:30:00",
          status: "REJECTED"
        },
        {
          id: 6,
          movieId: 2,
          movieTitle: "Vua Sư Tử",
          userId: 106,
          username: "Mai Thị F",
          rating: 5.0,
          comment: "Phim hoàn hảo cho cả gia đình xem cùng nhau. Nhạc phim thật tuyệt vời!",
          createdAt: "2025-07-10T09:20:00",
          updatedAt: "2025-07-10T09:20:00",
          status: "APPROVED"
        },
        {
          id: 7,
          movieId: 5,
          movieTitle: "Ma Trận: Hồi Sinh",
          userId: 107,
          username: "Trịnh Văn G",
          rating: 3.0,
          comment: "Kỹ xảo tốt nhưng cốt truyện không hay bằng phần đầu tiên.",
          createdAt: "2025-07-05T18:15:00",
          updatedAt: "2025-07-05T18:15:00",
          status: "APPROVED"
        },
        {
          id: 8,
          movieId: 3,
          movieTitle: "Fast X",
          userId: 108,
          username: "Đỗ Thị H",
          rating: 4.5,
          comment: "Phim hành động đúng chất Fast & Furious, nhiều cảnh đua xe mãn nhãn!",
          createdAt: "2025-06-28T14:10:00",
          updatedAt: "2025-06-28T14:10:00",
          status: "APPROVED"
        }
      ];
      
      // Lọc reviews theo tìm kiếm
      let filteredReviews = [...mockReviews];
      
      if (searchTerm) {
        const lowerSearchTerm = searchTerm.toLowerCase();
        filteredReviews = filteredReviews.filter(
          review => review.comment.toLowerCase().includes(lowerSearchTerm) ||
                    review.username.toLowerCase().includes(lowerSearchTerm) ||
                    review.movieTitle.toLowerCase().includes(lowerSearchTerm)
        );
      }
      
      if (filterMovie) {
        filteredReviews = filteredReviews.filter(
          review => review.movieTitle.toLowerCase().includes(filterMovie.toLowerCase())
        );
      }
      
      if (filterUser) {
        filteredReviews = filteredReviews.filter(
          review => review.username.toLowerCase().includes(filterUser.toLowerCase())
        );
      }
      
      // Sắp xếp
      filteredReviews.sort((a, b) => {
        if (sortField === 'rating') {
          return sortDirection === 'asc' ? a.rating - b.rating : b.rating - a.rating;
        } else if (sortField === 'createdAt') {
          return sortDirection === 'asc' 
            ? new Date(a.createdAt) - new Date(b.createdAt) 
            : new Date(b.createdAt) - new Date(a.createdAt);
        }
        return 0;
      });
      
      setTotalItems(filteredReviews.length);
      
      // Phân trang
      const indexOfLastItem = currentPage * itemsPerPage;
      const indexOfFirstItem = indexOfLastItem - itemsPerPage;
      const currentItems = filteredReviews.slice(indexOfFirstItem, indexOfLastItem);
      
      setReviews(currentItems);
      setLoading(false);
    }, 1000);
  }, [currentPage, itemsPerPage, searchTerm, sortField, sortDirection, filterMovie, filterUser]);
  
  const handleSort = (field) => {
    if (field === sortField) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };
  
  const handleSearch = (e) => {
    e.preventDefault();
    // Search là được kích hoạt thông qua useEffect
  };
  
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };
  
  const handleDeleteClick = (review) => {
    setSelectedReview(review);
    setShowDeleteModal(true);
  };
  
  const handleDelete = () => {
    // Trong ứng dụng thực tế, đây sẽ là một API call
    setReviews(reviews.filter(review => review.id !== selectedReview.id));
    setShowDeleteModal(false);
    setSelectedReview(null);
    
    // Giảm totalItems
    setTotalItems(totalItems - 1);
    
    // Kiểm tra nếu trang hiện tại không còn items nào
    if (reviews.length === 1 && currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };
  
  const handleStatusChange = (reviewId, newStatus) => {
    // Trong ứng dụng thực tế, đây sẽ là một API call
    const updatedReviews = reviews.map(review => 
      review.id === reviewId ? { ...review, status: newStatus } : review
    );
    
    setReviews(updatedReviews);
  };
  
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const pageNumbers = [];
  
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }
  
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'APPROVED':
        return 'bg-green-100 text-green-800';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'REJECTED':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Quản lý đánh giá phim</h1>
      </div>
      
      {/* Search and Filter Section */}
      <div className="bg-white p-4 shadow rounded-lg mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="col-span-1 md:col-span-2">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <input
                  type="text"
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Tìm kiếm đánh giá..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <svg className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </div>
            </form>
          </div>
          
          <div>
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Lọc theo phim..."
              value={filterMovie}
              onChange={(e) => setFilterMovie(e.target.value)}
            />
          </div>
          
          <div>
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Lọc theo người dùng..."
              value={filterUser}
              onChange={(e) => setFilterUser(e.target.value)}
            />
          </div>
        </div>
      </div>
      
      {/* Table */}
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : reviews.length > 0 ? (
          <>
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                    onClick={() => handleSort('createdAt')}
                  >
                    <div className="flex items-center">
                      Ngày tạo
                      {sortField === 'createdAt' && (
                        <span className="ml-1">
                          {sortDirection === 'asc' ? '↑' : '↓'}
                        </span>
                      )}
                    </div>
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Phim
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Người dùng
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                    onClick={() => handleSort('rating')}
                  >
                    <div className="flex items-center">
                      Đánh giá
                      {sortField === 'rating' && (
                        <span className="ml-1">
                          {sortDirection === 'asc' ? '↑' : '↓'}
                        </span>
                      )}
                    </div>
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Trạng thái
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Thao tác
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {reviews.map((review) => (
                  <tr key={review.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(review.createdAt).toLocaleString('vi-VN')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{review.movieTitle}</div>
                      <div className="text-sm text-gray-500">ID: {review.movieId}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{review.username}</div>
                      <div className="text-sm text-gray-500">ID: {review.userId}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="text-yellow-500 mr-1">★</span>
                        <span>{review.rating}/5.0</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1 line-clamp-1">{review.comment}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadgeClass(review.status)}`}
                        value={review.status}
                        onChange={(e) => handleStatusChange(review.id, e.target.value)}
                      >
                        <option value="APPROVED">Đã duyệt</option>
                        <option value="PENDING">Đang chờ</option>
                        <option value="REJECTED">Từ chối</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleDeleteClick(review)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {/* Pagination */}
            <div className="px-6 py-3 flex items-center justify-between border-t border-gray-200">
              <div className="flex-1 flex justify-between items-center">
                <p className="text-sm text-gray-700">
                  Hiển thị <span className="font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> đến <span className="font-medium">
                    {Math.min(currentPage * itemsPerPage, totalItems)}
                  </span> trong <span className="font-medium">{totalItems}</span> đánh giá
                </p>
                <div>
                  <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className={`relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium ${
                        currentPage === 1
                          ? 'text-gray-300 cursor-not-allowed'
                          : 'text-gray-500 hover:bg-gray-50'
                      }`}
                    >
                      <span className="sr-only">Trang trước</span>
                      &laquo;
                    </button>
                    {pageNumbers.map(number => (
                      <button
                        key={number}
                        onClick={() => handlePageChange(number)}
                        className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                          currentPage === number
                            ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                            : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        {number}
                      </button>
                    ))}
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className={`relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium ${
                        currentPage === totalPages
                          ? 'text-gray-300 cursor-not-allowed'
                          : 'text-gray-500 hover:bg-gray-50'
                      }`}
                    >
                      <span className="sr-only">Trang sau</span>
                      &raquo;
                    </button>
                  </nav>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-10">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="mt-2 text-lg font-medium text-gray-900">Không tìm thấy đánh giá nào</h3>
            <p className="mt-1 text-sm text-gray-500">
              Không có đánh giá nào phù hợp với tiêu chí tìm kiếm.
            </p>
          </div>
        )}
      </div>
      
      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="fixed inset-0 bg-black bg-opacity-50"></div>
          <div className="bg-white rounded-lg p-6 z-10 max-w-md w-full">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Xác nhận xóa</h3>
            <p className="text-gray-500 mb-6">
              Bạn có chắc chắn muốn xóa đánh giá của <strong>{selectedReview?.username}</strong> về phim <strong>{selectedReview?.movieTitle}</strong>?
            </p>
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                Hủy
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminReviews;
