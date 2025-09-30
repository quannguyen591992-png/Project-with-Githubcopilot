import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { FaEdit, FaTrash, FaPlus, FaEye, FaEyeSlash, FaArrowUp, FaArrowDown } from 'react-icons/fa';

const BannerManagement = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingBanner, setEditingBanner] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const navigate = useNavigate();

  // Fetch banners
  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      setLoading(true);
      // Thử đọc từ localStorage trước
      const localBanners = localStorage.getItem('banners');
      if (localBanners) {
        setBanners(JSON.parse(localBanners));
        setError(null);
        setLoading(false);
        return;
      }

      // Nếu không có trong localStorage, thử gọi API
      const response = await api.get('/api/banners');
      setBanners(response.data);
      // Lưu vào localStorage
      localStorage.setItem('banners', JSON.stringify(response.data));
      setError(null);
    } catch (err) {
      console.error('Error fetching banners:', err);
      setError('Không thể tải danh sách banner. Vui lòng thử lại sau.');
      
      // Nếu không có dữ liệu, sử dụng dữ liệu mẫu
      const sampleBanners = [
        {
          id: 1,
          title: "Bom Tấn Mùa Hè 2025",
          description: "Đặt vé ngay hôm nay để xem những bộ phim bom tấn mới nhất",
          imageUrl: "https://via.placeholder.com/1200x500?text=Summer+Blockbusters",
          buttonText: "Đặt vé ngay",
          buttonLink: "/search?status=now_showing",
          active: true,
          displayOrder: 1
        },
        {
          id: 2,
          title: "Khuyến Mãi Đặc Biệt",
          description: "Giảm 30% cho tất cả các suất chiếu vào thứ 3 hàng tuần",
          imageUrl: "https://via.placeholder.com/1200x500?text=Special+Promotion",
          buttonText: "Xem chi tiết",
          buttonLink: "/search?status=now_showing",
          active: true,
          displayOrder: 2
        },
        {
          id: 3,
          title: "Phim Sắp Ra Mắt",
          description: "Những tựa phim bom tấn sẽ công chiếu trong tháng tới",
          imageUrl: "https://via.placeholder.com/1200x500?text=Coming+Soon",
          buttonText: "Khám phá ngay",
          buttonLink: "/search?status=coming_soon",
          active: true,
          displayOrder: 3
        }
      ];
      setBanners(sampleBanners);
      localStorage.setItem('banners', JSON.stringify(sampleBanners));
    } finally {
      setLoading(false);
    }
  };

  // Handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle URL input
  const handleImageUrlChange = (e) => {
    const url = e.target.value;
    if (url) {
      setSelectedFile(null); // Clear selected file when URL is entered
      setImagePreview(url);
    }
  };

  // Add or update banner
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Đọc URL ảnh từ form nếu có
      const imageUrlFromForm = e.target.imageUrl?.value;
      
      // Các dữ liệu cơ bản từ form
      const bannerData = {
        title: e.target.title.value,
        description: e.target.description.value,
        buttonText: e.target.buttonText.value,
        buttonLink: e.target.buttonLink.value,
        active: e.target.active.checked
      };
      
      // Nếu đang chỉnh sửa banner
      if (editingBanner?.id) {
        bannerData.id = editingBanner.id;
        
        // Ưu tiên sử dụng ảnh từ selectedFile, sau đó đến URL từ form, cuối cùng giữ URL cũ
        if (selectedFile) {
          bannerData.imageUrl = imagePreview; // Dữ liệu Base64 từ file
        } else if (imageUrlFromForm) {
          bannerData.imageUrl = imageUrlFromForm; // URL từ form
        } else {
          bannerData.imageUrl = editingBanner.imageUrl; // Giữ URL cũ
        }
        
        // Cập nhật banner trong state
        const updatedBanners = banners.map(banner => 
          banner.id === editingBanner.id ? {...banner, ...bannerData} : banner
        );
        
        setBanners(updatedBanners);
        // Lưu vào localStorage
        localStorage.setItem('banners', JSON.stringify(updatedBanners));
        
        alert('Cập nhật banner thành công');
      } 
      // Tạo banner mới
      else {
        // Yêu cầu phải có ảnh (file hoặc URL) cho banner mới
        if (!selectedFile && !imageUrlFromForm) {
          setError('Vui lòng chọn một hình ảnh hoặc nhập URL hình ảnh cho banner.');
          return;
        }
        
        // Tạo ID mới (giả lập)
        const newId = Math.max(0, ...banners.map(b => b.id)) + 1;
        
        const newBanner = {
          ...bannerData,
          id: newId,
          // Ưu tiên sử dụng ảnh từ file, sau đó đến URL từ form
          imageUrl: selectedFile ? imagePreview : imageUrlFromForm,
          displayOrder: banners.length + 1,
          createdAt: new Date().toISOString()
        };
        
        // Thêm banner mới vào state
        const updatedBanners = [...banners, newBanner];
        setBanners(updatedBanners);
        
        // Lưu vào localStorage
        localStorage.setItem('banners', JSON.stringify(updatedBanners));
        
        alert('Thêm banner mới thành công');
      }
      
      // Reset form
      resetForm();
      
    } catch (err) {
      console.error('Error saving banner:', err);
      setError('Không thể lưu banner. Vui lòng thử lại.');
    }
  };

  // Reset form after submit
  const resetForm = () => {
    setEditingBanner(null);
    setSelectedFile(null);
    setImagePreview('');
    setIsModalOpen(false);
  };

  // Delete banner
  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa banner này?')) {
      try {
        // Xóa khỏi state
        const updatedBanners = banners.filter(banner => banner.id !== id);
        setBanners(updatedBanners);
        
        // Cập nhật localStorage
        localStorage.setItem('banners', JSON.stringify(updatedBanners));
        
        alert('Xóa banner thành công');
      } catch (err) {
        console.error('Error deleting banner:', err);
        setError('Không thể xóa banner. Vui lòng thử lại.');
      }
    }
  };

  // Toggle banner active status
  const toggleActive = async (banner) => {
    try {
      const updatedBanner = { ...banner, active: !banner.active };
      
      // Cập nhật trong state
      const updatedBanners = banners.map(b => 
        b.id === banner.id ? updatedBanner : b
      );
      
      setBanners(updatedBanners);
      
      // Cập nhật localStorage
      localStorage.setItem('banners', JSON.stringify(updatedBanners));
      
      alert(updatedBanner.active ? 'Đã kích hoạt banner' : 'Đã vô hiệu hóa banner');
    } catch (err) {
      console.error('Error toggling banner status:', err);
      setError('Không thể thay đổi trạng thái banner. Vui lòng thử lại.');
    }
  };

  // Handle reordering
  const handleDragEnd = async (result) => {
    if (!result.destination) return;
    
    const items = Array.from(banners);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    
    // Cập nhật thứ tự hiển thị
    const updatedBanners = items.map((banner, index) => ({
      ...banner,
      displayOrder: index + 1
    }));
    
    // Cập nhật state và localStorage
    setBanners(updatedBanners);
    localStorage.setItem('banners', JSON.stringify(updatedBanners));
    
    // Thông báo cho người dùng
    setError(null);
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="w-full h-96 flex items-center justify-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Quản lý Banner Trang Chủ</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center"
        >
          <FaPlus className="mr-2" /> Thêm Banner Mới
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Banner List */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="banners">
            {(provided) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="divide-y divide-gray-200"
              >
                {banners.length === 0 ? (
                  <div className="p-4 text-center text-gray-500">
                    Chưa có banner nào. Hãy thêm banner mới!
                  </div>
                ) : (
                  banners.map((banner, index) => (
                    <Draggable key={banner.id} draggableId={banner.id.toString()} index={index}>
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className="p-4 hover:bg-gray-50 flex items-center"
                        >
                          <div className="w-16 h-16 mr-4 flex-shrink-0">
                            <img
                              src={banner.imageUrl}
                              alt={banner.title}
                              className="w-full h-full object-cover rounded-md"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-gray-900 truncate">
                              {banner.title}
                            </p>
                            <p className="text-sm text-gray-500 truncate">
                              {banner.description || "Không có mô tả"}
                            </p>
                            <div className="flex items-center mt-1">
                              <span className={`px-2 py-1 text-xs rounded-full ${banner.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                {banner.active ? 'Đang hiển thị' : 'Đã ẩn'}
                              </span>
                              {banner.buttonText && (
                                <span className="ml-2 text-xs text-gray-500">
                                  Button: {banner.buttonText}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => toggleActive(banner)}
                              className={`p-2 rounded-full ${banner.active ? 'text-green-600 hover:bg-green-100' : 'text-red-600 hover:bg-red-100'}`}
                              title={banner.active ? 'Ẩn banner' : 'Hiển thị banner'}
                            >
                              {banner.active ? <FaEye /> : <FaEyeSlash />}
                            </button>
                            <button
                              onClick={() => {
                                setEditingBanner(banner);
                                setImagePreview(banner.imageUrl);
                                setIsModalOpen(true);
                              }}
                              className="p-2 text-blue-600 hover:bg-blue-100 rounded-full"
                              title="Chỉnh sửa"
                            >
                              <FaEdit />
                            </button>
                            <button
                              onClick={() => handleDelete(banner.id)}
                              className="p-2 text-red-600 hover:bg-red-100 rounded-full"
                              title="Xóa"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))
                )}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-bold mb-4">
                {editingBanner ? 'Chỉnh sửa Banner' : 'Thêm Banner Mới'}
              </h2>
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">
                    Tiêu đề <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    defaultValue={editingBanner?.title || ''}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">
                    Mô tả
                  </label>
                  <textarea
                    name="description"
                    defaultValue={editingBanner?.description || ''}
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ></textarea>
                </div>
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">
                    Hình ảnh {!editingBanner && <span className="text-red-500">*</span>}
                  </label>
                  <div className="flex items-center space-x-4">
                    {imagePreview && (
                      <div className="w-32 h-20 relative">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-full h-full object-cover rounded-md"
                        />
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="flex-1"
                    />
                  </div>
                  <div className="mt-3">
                    <label className="block text-gray-700 font-medium mb-2">
                      hoặc URL hình ảnh
                    </label>
                    <input
                      type="text"
                      name="imageUrl"
                      defaultValue={editingBanner?.imageUrl || ''}
                      placeholder="https://example.com/image.jpg"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      onChange={handleImageUrlChange}
                    />
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    Khuyến nghị: Kích thước 1920x500 pixels, tỉ lệ 16:9
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Nút nhấn (tùy chọn)
                    </label>
                    <input
                      type="text"
                      name="buttonText"
                      defaultValue={editingBanner?.buttonText || ''}
                      placeholder="Đặt vé ngay"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Đường dẫn nút nhấn
                    </label>
                    <input
                      type="text"
                      name="buttonLink"
                      defaultValue={editingBanner?.buttonLink || ''}
                      placeholder="/movies"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="active"
                      defaultChecked={editingBanner ? editingBanner.active : true}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-gray-700">Hiển thị banner</span>
                  </label>
                </div>
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    {editingBanner ? 'Cập nhật' : 'Thêm Banner'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BannerManagement;
