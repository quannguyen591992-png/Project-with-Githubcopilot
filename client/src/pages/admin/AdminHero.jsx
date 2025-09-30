import React, { useState, useEffect, useRef } from "react";
import { HeroService } from "../../services";
import { toast } from "react-toastify";
import useAuthStore from "../../store/authStore";

const AdminHero = () => {
  const { user } = useAuthStore();
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [hero, setHero] = useState({
    title: "",
    subtitle: "",
    imageUrl: "",
    ctaText: "",
    ctaLink: "",
  });
  const [previewImage, setPreviewImage] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  // Fetch current hero data
  useEffect(() => {
    const fetchHero = async () => {
      try {
        setLoading(true);
        const response = await HeroService.getHero();
        if (response.data) {
          setHero(response.data);
          setPreviewImage(response.data.imageUrl);
        }
      } catch (err) {
        console.error("Error fetching hero data:", err);
        toast.error("Không thể tải dữ liệu banner. Vui lòng thử lại sau.");
      } finally {
        setLoading(false);
      }
    };

    fetchHero();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setHero({ ...hero, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      
      // Create form data to handle file upload
      const formData = new FormData();
      formData.append("title", hero.title);
      formData.append("subtitle", hero.subtitle);
      formData.append("ctaText", hero.ctaText);
      formData.append("ctaLink", hero.ctaLink);
      
      if (selectedFile) {
        formData.append("image", selectedFile);
      }
      
      // Log token for debugging
      const token = localStorage.getItem('token');
      console.log('Submit with token:', token ? 'Token exists' : 'No token found');
      
      // Call API to update hero
      const response = await HeroService.updateHero(formData);
      console.log('Update hero response:', response);
      
      toast.success("🎉 Banner đã được cập nhật thành công!");
      
      // Reload page after 2 seconds to show updated banner
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (err) {
      console.error("Error updating hero:", err);
      toast.error(`❌ Không thể cập nhật banner: ${err.response?.data?.message || err.message || 'Vui lòng thử lại sau.'}`);
    } finally {
      setLoading(false);
    }
  };

  // Check if user is admin
  if (user?.role !== "ADMIN") {
    return (
      <div className="container mx-auto p-4">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p>Bạn không có quyền truy cập trang này.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Quản lý Banner Trang Chủ</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2">
              Ảnh Banner <span className="text-red-500">*</span>
            </label>
            <div className="mb-4">
              {previewImage ? (
                <img 
                  src={previewImage} 
                  alt="Preview" 
                  className="w-full h-64 object-cover rounded-lg mb-2" 
                />
              ) : (
                <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Chưa có ảnh</p>
                </div>
              )}
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current.click()}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Chọn ảnh
            </button>
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">
              Tiêu đề <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={hero.title}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">
              Tiêu đề phụ
            </label>
            <input
              type="text"
              name="subtitle"
              value={hero.subtitle}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">
              Nút hành động - Văn bản
            </label>
            <input
              type="text"
              name="ctaText"
              value={hero.ctaText}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ví dụ: Đặt vé ngay"
            />
          </div>
          
          <div className="mb-6">
            <label className="block text-gray-700 mb-2">
              Nút hành động - Đường dẫn
            </label>
            <input
              type="text"
              name="ctaLink"
              value={hero.ctaLink}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ví dụ: /movies hoặc /search?status=now_showing"
            />
          </div>
          
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 disabled:bg-gray-400"
              disabled={loading}
            >
              {loading ? "Đang lưu..." : "Lưu thay đổi"}
            </button>
          </div>
        </form>
      </div>
      
      <div className="mt-8 bg-blue-50 p-4 rounded-lg">
        <h3 className="font-bold text-blue-800 mb-2">Hướng dẫn:</h3>
        <ul className="list-disc pl-5 text-blue-800">
          <li>Kích thước ảnh banner nên có tỷ lệ 2.4:1 (ví dụ: 1200x500 pixel)</li>
          <li>Định dạng ảnh hỗ trợ: JPG, PNG, WebP</li>
          <li>Kích thước tối đa: 2MB</li>
          <li>Nút hành động là tùy chọn, có thể để trống nếu không cần</li>
        </ul>
      </div>
    </div>
  );
};

export default AdminHero;
