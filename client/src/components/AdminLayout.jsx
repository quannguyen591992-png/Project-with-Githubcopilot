import React, { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { FiHome, FiFilm, FiTag, FiMapPin, FiMonitor, FiCalendar, FiImage, FiMessageSquare, FiMenu, FiX, FiBell, FiLogOut, FiUser } from "react-icons/fi";
import useAuthStore from "../store/authStore";

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { user, logout } = useAuthStore();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Enhanced logout function
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Kiểm tra path hiện tại để highlight menu item
  const isActive = (path) => {
    // Trường hợp đặc biệt cho trang Dashboard
    if (path === '/admin') {
      // Dashboard nên được active khi đường dẫn chính xác là '/admin'
      // hoặc bắt đầu bằng '/admin' và không có phần phụ khác (ngoại trừ query params)
      const pathWithoutParams = location.pathname.split('?')[0];
      return pathWithoutParams === '/admin' || pathWithoutParams === '/admin/';
    }
    // Cho các menu khác, kiểm tra xem đường dẫn hiện tại có bắt đầu bằng path không
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Enhanced Sidebar */}
      <div 
        className={`bg-gradient-to-b from-gray-900 to-gray-800 text-white ${isSidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300 ease-in-out fixed inset-y-0 left-0 z-50 shadow-2xl`}
      >
        {/* Logo & Toggle */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-700/50">
          {isSidebarOpen ? (
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-cinema rounded-lg flex items-center justify-center">
                <FiFilm className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Cinema Admin
              </h1>
            </div>
          ) : (
            <div className="w-8 h-8 bg-gradient-cinema rounded-lg flex items-center justify-center mx-auto">
              <FiFilm className="w-5 h-5 text-white" />
            </div>
          )}
          <button 
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-gray-700/50 focus:outline-none transition-colors duration-200"
          >
            {isSidebarOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>
        
        {/* Navigation Menu */}
        <div className="overflow-y-auto h-full pb-20">
          <nav className="mt-6 px-3">
            <Link
              to="/admin"
              className={`flex items-center px-4 py-3 mb-2 rounded-xl transition-all duration-200 ${
                isActive('/admin') 
                  ? 'bg-gradient-cinema text-white shadow-lg' 
                  : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
              }`}
            >
              <FiHome className="w-5 h-5 mr-3" />
              {isSidebarOpen && <span className="font-medium">Bảng điều khiển</span>}
            </Link>
            
            <Link
              to="/admin/movies"
              className={`flex items-center px-4 py-3 mb-2 rounded-xl transition-all duration-200 ${
                isActive('/admin/movies') 
                  ? 'bg-gradient-cinema text-white shadow-lg' 
                  : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
              }`}
            >
              <FiFilm className="w-5 h-5 mr-3" />
              {isSidebarOpen && <span className="font-medium">Quản lý phim</span>}
            </Link>
            
            <Link
              to="/admin/genres"
              className={`flex items-center px-4 py-3 mb-2 rounded-xl transition-all duration-200 ${
                isActive('/admin/genres') 
                  ? 'bg-gradient-cinema text-white shadow-lg' 
                  : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
              }`}
            >
              <FiTag className="w-5 h-5 mr-3" />
              {isSidebarOpen && <span className="font-medium">Thể loại phim</span>}
            </Link>
            
            <Link
              to="/admin/cinemas"
              className={`flex items-center px-4 py-3 mb-2 rounded-xl transition-all duration-200 ${
                isActive('/admin/cinemas') 
                  ? 'bg-gradient-cinema text-white shadow-lg' 
                  : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
              }`}
            >
              <FiMapPin className="w-5 h-5 mr-3" />
              {isSidebarOpen && <span className="font-medium">Quản lý rạp</span>}
            </Link>

            <Link
              to="/admin/screens"
              className={`flex items-center px-4 py-3 mb-2 rounded-xl transition-all duration-200 ${
                isActive('/admin/screens') 
                  ? 'bg-gradient-cinema text-white shadow-lg' 
                  : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
              }`}
            >
              <FiMonitor className="w-5 h-5 mr-3" />
              {isSidebarOpen && <span className="font-medium">Phòng chiếu</span>}
            </Link>

            <Link
              to="/admin/showtimes"
              className={`flex items-center px-4 py-3 mb-2 rounded-xl transition-all duration-200 ${
                isActive('/admin/showtimes') 
                  ? 'bg-gradient-cinema text-white shadow-lg' 
                  : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
              }`}
            >
              <FiCalendar className="w-5 h-5 mr-3" />
              {isSidebarOpen && <span className="font-medium">Lịch chiếu</span>}
            </Link>
            
            <Link
              to="/admin/banners"
              className={`flex items-center px-4 py-3 mb-2 rounded-xl transition-all duration-200 ${
                isActive('/admin/banners') 
                  ? 'bg-gradient-cinema text-white shadow-lg' 
                  : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
              }`}
            >
              <FiImage className="w-5 h-5 mr-3" />
              {isSidebarOpen && <span className="font-medium">Banner</span>}
            </Link>
            
            <Link
              to="/admin/reviews"
              className={`flex items-center px-4 py-3 mb-2 rounded-xl transition-all duration-200 ${
                isActive('/admin/reviews') 
                  ? 'bg-gradient-cinema text-white shadow-lg' 
                  : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
              }`}
            >
              <FiMessageSquare className="w-5 h-5 mr-3" />
              {isSidebarOpen && <span className="font-medium">Đánh giá</span>}
            </Link>
          </nav>
          
          {/* User Profile */}
          <div className="absolute bottom-0 w-full border-t border-gray-700/50 p-4">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-cinema rounded-xl flex items-center justify-center">
                <FiUser className="w-5 h-5 text-white" />
              </div>
              {isSidebarOpen && (
                <div className="ml-3 flex-1">
                  <p className="font-medium text-white">{user?.username || 'Admin'}</p>
                  <p className="text-sm text-gray-400">{user?.email}</p>
                  <button 
                    onClick={handleLogout}
                    className="flex items-center space-x-1 text-sm text-gray-400 hover:text-white transition-colors duration-200 mt-1"
                  >
                    <FiLogOut className="w-4 h-4" />
                    <span>Đăng xuất</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Main Content */}
      <div className={`flex-1 ${isSidebarOpen ? 'ml-64' : 'ml-20'} transition-all duration-300 ease-in-out`}>
        {/* Enhanced Header */}
        <header className="bg-white/80 backdrop-blur-lg shadow-sm border-b border-gray-200/50 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {location.pathname === '/admin' && '🎬 Bảng điều khiển'}
                {location.pathname === '/admin/movies' && '🎥 Quản lý phim'}
                {location.pathname === '/admin/genres' && '🏷️ Thể loại phim'}
                {location.pathname === '/admin/cinemas' && '🏢 Quản lý rạp chiếu phim'}
                {location.pathname === '/admin/screens' && '📺 Quản lý phòng chiếu'}
                {location.pathname === '/admin/showtimes' && '📅 Quản lý lịch chiếu'}
                {location.pathname === '/admin/banners' && '🖼️ Quản lý banner trang chủ'}
                {location.pathname === '/admin/reviews' && '💬 Đánh giá phim'}
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Chào mừng trở lại, {user?.username || 'Admin'}!
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Link 
                to="/" 
                className="p-2 text-gray-500 hover:text-cinema-primary hover:bg-gray-100 rounded-xl transition-all duration-200"
                title="Về trang chủ"
              >
                <FiHome className="w-5 h-5" />
              </Link>
              <button 
                className="p-2 text-gray-500 hover:text-cinema-primary hover:bg-gray-100 rounded-xl transition-all duration-200 relative"
                title="Thông báo"
              >
                <FiBell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-cinema-primary rounded-full animate-pulse"></span>
              </button>
            </div>
          </div>
        </header>
        
        {/* Enhanced Main Content Area */}
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-4 sm:px-0">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
